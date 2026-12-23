// Checks the live site on a schedule and emails when a page runs a script the build
// didn't produce. known-scripts.json is written by scripts/build-monitor.mjs.
import { EmailMessage } from "cloudflare:email";
import creators from "../known-creators.json";
import known from "../known-scripts.json";
import { pageScripts } from "../../scripts/page-scripts.mjs";
import { checkCreators } from "./creators.js";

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
// How long to wait before trying a failed request again.
const retryDelay = 5000;

async function sha256(text) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

// Fetches a URL, and tries once more after a pause when the connection drops or the
// server answers with a 5xx, so a passing blip doesn't raise an alert.
async function fetchSteady(url, init) {
  try {
    const response = await fetch(url, init);
    if (response.status < 500) return response;
  } catch {
    // The second try below reports the error if it fails again.
  }
  await new Promise((resolve) => setTimeout(resolve, retryDelay));
  return fetch(url, init);
}

const pageRequest = {
  headers: { "user-agent": userAgent, "cache-control": "no-cache" },
};

async function checkPage(path) {
  const problems = [];
  const response = await fetchSteady(known.origin + path, pageRequest);
  if (!(response.headers.get("content-type") ?? "").includes("text/html"))
    return [`${path}: expected an HTML page, got ${response.status}`];
  const html = await response.text();
  for (const { src, body } of pageScripts(html)) {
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

async function cloudflare(env, path) {
  const response = await fetch("https://api.cloudflare.com/client/v4" + path, {
    headers: { authorization: `Bearer ${env.CF_API_TOKEN}` },
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success)
    throw new Error(
      `Cloudflare API ${path.split("/").at(-1)}: ${response.status}`,
    );
  return body.result;
}

// A Worker fetching its own domain skips Workers routed in front of it, so the page check
// can't see one. This asks the account which Workers and routes exist instead.
export async function checkAccount(env) {
  if (!env.CF_API_TOKEN || !env.CF_ACCOUNT_ID || !env.CF_ZONE_ID)
    return [
      "Account check is not configured: CF_API_TOKEN, CF_ACCOUNT_ID or CF_ZONE_ID is missing",
    ];
  const allowedWorkers = new Set(
    (env.ALLOWED_WORKERS ?? "").split(",").map((name) => name.trim()),
  );
  const allowedRoutes = new Set(
    (env.ALLOWED_ROUTES ?? "")
      .split(",")
      .map((pattern) => pattern.trim())
      .filter(Boolean),
  );
  try {
    const [workers, routes] = await Promise.all([
      cloudflare(env, `/accounts/${env.CF_ACCOUNT_ID}/workers/scripts`),
      cloudflare(env, `/zones/${env.CF_ZONE_ID}/workers/routes`),
    ]);
    return [
      ...workers
        .filter((worker) => !allowedWorkers.has(worker.id))
        .map((worker) => `Unknown Worker in the account: ${worker.id}`),
      ...routes
        .filter((route) => !allowedRoutes.has(route.pattern))
        .map(
          (route) =>
            `Unknown Worker route: ${route.pattern} -> ${route.script ?? "none"}`,
        ),
    ];
  } catch (error) {
    return [`Account check failed: ${error.message}`];
  }
}

// Other sites to watch, from the WATCHED_SITES variable. Their pages are rendered per
// request, so scripts can't be compared with a build: this checks where scripts load
// from, that nothing is framed in, and that paths that must not exist stay gone.
export async function checkWatchedSites(env) {
  let sites;
  try {
    sites = JSON.parse(env.WATCHED_SITES || "[]");
  } catch {
    return ["WATCHED_SITES is not valid JSON"];
  }
  const checks = sites.flatMap((site) => {
    const allowed = new Set([
      new URL(site.origin).host,
      ...(site.scriptHosts ?? []),
    ]);
    const pages = (site.pages ?? ["/"]).map(async (path) => {
      const response = await fetchSteady(site.origin + path, pageRequest);
      if (!response.ok)
        return [`${site.origin}${path}: returned ${response.status}`];
      const html = await response.text();
      const problems = [];
      for (const { src } of pageScripts(html)) {
        if (!src) continue;
        const host = new URL(src, site.origin).host;
        if (!allowed.has(host))
          problems.push(`${site.origin}${path}: script loaded from ${host}`);
      }
      if (/<(?:iframe|object|embed)\b/i.test(html))
        problems.push(`${site.origin}${path}: page embeds a frame or object`);
      return problems;
    });
    const gone = (site.gonePaths ?? []).map(async (path) => {
      const response = await fetchSteady(site.origin + path);
      return response.status === 404
        ? []
        : [
            `${site.origin}${path}: should not exist but returned ${response.status}`,
          ];
    });
    return [...pages, ...gone].map((check) =>
      check.catch((error) => [`${site.origin}: ${error.message}`]),
    );
  });
  return (await Promise.all(checks)).flat();
}

const host = new URL(known.origin).host;
const securityAlert = {
  subject: `Security alert for ${host}`,
  intro: `The monitor for ${known.origin} found something unexpected:`,
  advice: "Check Workers Routes and the audit log in the Cloudflare dashboard.",
};
const creatorsAlert = {
  subject: `Creators' themes to look at on ${host}`,
  intro: "These listed repositories changed since they were checked:",
  advice:
    'Listings are in creators/ in the repository. For the full report, run the workflow "Creator themes report" from the Actions tab.',
};

async function alert(env, problems, { subject, intro, advice }) {
  const message = [
    `From: Site monitor <${env.ALERT_FROM}>`,
    `To: ${env.ALERT_TO}`,
    `Subject: ${subject}`,
    `Message-ID: <${crypto.randomUUID()}@${env.ALERT_FROM.split("@")[1]}>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    intro,
    "",
    ...problems.slice(0, 20).map((problem) => "- " + problem),
    problems.length > 20 ? `...and ${problems.length - 20} more.` : "",
    "",
    advice,
  ].join("\r\n");
  await env.ALERT_EMAIL.send(
    new EmailMessage(env.ALERT_FROM, env.ALERT_TO, message),
  );
}

export default {
  async scheduled(controller, env) {
    // One run a day is for the creators' repositories instead, so that each run stays within
    // the free plan's number of requests.
    const time = new Date(controller.scheduledTime);
    if (time.getUTCHours() === 6 && time.getUTCMinutes() === 10) {
      const problems = await checkCreators(creators, time, (url, init) =>
        fetchSteady(url, { ...init, headers: { "user-agent": userAgent } }),
      );
      console.log(
        `Checked creators' repositories: ${problems.length} problem(s).`,
        ...problems,
      );
      if (problems.length) await alert(env, problems, creatorsAlert);
      return;
    }
    const [site, account, watched] = await Promise.all([
      checkSite(),
      checkAccount(env),
      checkWatchedSites(env),
    ]);
    const problems = [...account, ...site.problems, ...watched];
    console.log(
      `Checked ${site.paths.length} pages, the account and the watched sites: ${problems.length} problem(s).`,
      ...problems,
    );
    if (problems.length) await alert(env, problems, securityAlert);
  },
  fetch() {
    return new Response("Not found", { status: 404 });
  },
};
