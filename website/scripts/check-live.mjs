// Checks that the live site runs only scripts this build produced. Run after `npm run build`:
//   node scripts/check-live.mjs [origin]
// Fails when a live page carries an inline script the build doesn't contain, loads a
// script from another host, or frames another site.
import { createHash, randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { productionOrigin } from "../site.mjs";

const origin = process.argv[2] ?? productionOrigin;
// Cloudflare adds its analytics beacon to every page at the edge.
const allowedHosts = new Set([
  new URL(origin).host,
  "static.cloudflareinsights.com",
]);
const userAgent =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

const hash = (text) => createHash("sha256").update(text).digest("base64");
const scripts = (html) =>
  [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].map(
    ([, attributes, body]) => ({
      src: attributes.match(/\bsrc=["']?([^"'\s>]+)/i)?.[1],
      body,
    }),
  );

const builtPages = readdirSync("dist", { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".html"));
const known = new Set();
for (const file of builtPages)
  for (const { src, body } of scripts(readFileSync(join("dist", file), "utf8")))
    if (!src) known.add(hash(body));

// The pages every visitor lands on, a page that doesn't exist, and a random sample.
const paths = builtPages.map(
  (file) => "/" + file.replaceAll("\\", "/").replace(/index\.html$/, ""),
);
const sample = paths
  .filter((path) => path.endsWith("/"))
  .sort(() => Math.random() - 0.5)
  .slice(0, 25);
const targets = new Set([
  "/",
  "/install/",
  "/terminal-themes/",
  "/themes/github-dark-default/",
  `/${randomUUID()}/`,
  ...sample,
]);

const problems = [];
for (const path of targets) {
  const response = await fetch(origin + path, {
    headers: { "user-agent": userAgent, "cache-control": "no-cache" },
  });
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) {
    problems.push(`${path}: expected an HTML page`);
    continue;
  }
  const html = await response.text();
  for (const { src, body } of scripts(html)) {
    if (src) {
      const host = new URL(src, origin).host;
      if (!allowedHosts.has(host))
        problems.push(`${path}: script loaded from ${host}`);
    } else if (!known.has(hash(body))) {
      problems.push(
        `${path}: inline script not in the build: ${body.trim().slice(0, 80)}`,
      );
    }
  }
  if (/<(?:iframe|object|embed)\b/i.test(html))
    problems.push(`${path}: page embeds a frame or object`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `Checked ${targets.size} live pages on ${origin}: no foreign scripts.`,
);
