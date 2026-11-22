// Checks the live site on a schedule and emails when a page runs a script the build
// didn't produce. known-scripts.json is written by scripts/build-monitor.mjs.
import { EmailMessage } from "cloudflare:email";
import known from "../known-scripts.json";

const knownHashes = new Set(known.hashes);
// Cloudflare adds its analytics beacon to every page at the edge.
const allowedHosts = new Set([
  new URL(known.origin).host,
  "static.cloudflareinsights.com",
]);
const userAgent =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
// Each run checks a few pages, so a run stays within the free plan's limits.
const pagesPerRun = 6;

async function sha256(text) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

async function checkPage(path) {
  const problems = [];
  const response = await fetch(known.origin + path, {
    headers: { "user-agent": userAgent, "cache-control": "no-cache" },
  });
  if (!(response.headers.get("content-type") ?? "").includes("text/html"))
    return [`${path}: expected an HTML page, got ${response.status}`];
  const html = await response.text();
  for (const [, attributes, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    const src = attributes.match(/\bsrc=["']?([^"'\s>]+)/i)?.[1];
    if (src) {
      const host = new URL(src, known.origin).host;
      if (!allowedHosts.has(host))
        problems.push(`${path}: script loaded from ${host}`);
    } else if (!knownHashes.has(await sha256(body))) {
      problems.push(
        `${path}: inline script not in the build: ${body.trim().slice(0, 80)}`,
      );
    }
  }
  if (/<(?:iframe|object|embed)\b/i.test(html))
    problems.push(`${path}: page embeds a frame or object`);
  return problems;
}

export async function checkSite() {
  const random = [...known.paths]
    .sort(() => Math.random() - 0.5)
    .slice(0, pagesPerRun - 2);
  // The home page, a page that doesn't exist, and a random sample.
  const paths = ["/", `/${crypto.randomUUID()}/`, ...random];
  const results = await Promise.all(
    paths.map((path) =>
      checkPage(path).catch((error) => [`${path}: ${error.message}`]),
    ),
  );
  return { paths, problems: results.flat() };
}

async function alert(env, problems) {
  const host = new URL(known.origin).host;
  const message = [
    `From: Site monitor <${env.ALERT_FROM}>`,
    `To: ${env.ALERT_TO}`,
    `Subject: Foreign script on ${host}`,
    `Message-ID: <${crypto.randomUUID()}@${env.ALERT_FROM.split("@")[1]}>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    `The live site ${known.origin} is serving something the build doesn't contain:`,
    "",
    ...problems.slice(0, 20).map((problem) => "- " + problem),
    problems.length > 20 ? `...and ${problems.length - 20} more.` : "",
    "",
    "Check Workers Routes and the audit log in the Cloudflare dashboard.",
  ].join("\r\n");
  await env.ALERT_EMAIL.send(
    new EmailMessage(env.ALERT_FROM, env.ALERT_TO, message),
  );
}

export default {
  async scheduled(_controller, env) {
    const { paths, problems } = await checkSite();
    console.log(
      `Checked ${paths.length} pages: ${problems.length} problem(s).`,
      ...problems,
    );
    if (problems.length) await alert(env, problems);
  },
  fetch() {
    return new Response("Not found", { status: 404 });
  },
};
