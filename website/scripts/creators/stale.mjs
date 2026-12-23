// Looks for listings whose repository went away, moved or changed since they were checked, and
// writes a report for the owner. Nothing is changed or sent to the creators.
//   npm run stale:creators -- report.md
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { listFolders } from "./listings.mjs";
import { parseCommand } from "./rules.mjs";
import { licenseOf } from "./source.mjs";

/**
 * @typedef {object} Repo What GitHub says about a listing's repository now.
 * @property {string} name Its current owner/name.
 * @property {boolean} archived
 * @property {string} [license] As in a listing, or undefined when we don't recognize it.
 * @property {string} [checkedVersion] The last change to the theme when it was checked.
 * @property {string} [latestVersion] The last change to the theme now.
 * @property {string} [checkedEntry] How the marketplace installed it when it was checked.
 * @property {string} [latestEntry] How the marketplace installs it now.
 */

/**
 * The most important difference between a listing and its repository.
 * @param {{ repo: string, license: string, checked: string }} listing
 * @param {Repo} [repo] Undefined when it isn't public anymore.
 * @param {Date} [now]
 * @returns {"ok" | "gone" | "moved" | "archived" | "relicensed" | "changed"}
 */
export function compare(listing, repo, now = new Date()) {
  if (!repo) return "gone";
  if (repo.name.toLowerCase() !== listing.repo.toLowerCase()) return "moved";
  if (repo.archived) return "archived";
  if (repo.license && repo.license !== listing.license) return "relicensed";
  if (!repo.checkedVersion || repo.checkedEntry !== repo.latestEntry)
    return "changed";
  // Some creators update every day, and each page shows when it was checked, so an ordinary
  // update can wait.
  const days = (now.getTime() - Date.parse(listing.checked)) / 86_400_000;
  if (repo.checkedVersion !== repo.latestVersion && days > 30) return "changed";
  return "ok";
}

/** @type {[string, string, string][]} */
const sections = [
  [
    "gone",
    "The repository is gone",
    "Remove these listings, unless the repository comes back.",
  ],
  ["moved", "The repository moved", 'Change "repo" to its new name.'],
  [
    "archived",
    "The repository is archived",
    "The creator stopped working on these. They may still be fine to list.",
  ],
  [
    "relicensed",
    "The license changed",
    'Change "license", and check that we may still show the picture.',
  ],
  [
    "changed",
    "The theme changed",
    'Set "commit" and "checked" to the new version, then run the check to see whether its access changed.',
  ],
];

/** The report as Markdown, or "" when every listing is fine. */
export function report(results) {
  const parts = sections.flatMap(([kind, title, advice]) => {
    const found = results.filter((r) => r.result === kind);
    if (!found.length) return [];
    const rows = found.map(
      ({ folder, data }) =>
        `- \`${folder}\` ([repository](https://github.com/${data.repo}))`,
    );
    return [`### ${title}\n\n${rows.join("\n")}\n\n${advice}`];
  });
  return parts.length
    ? `These creator themes are different from when they were checked.\n\n${parts.join("\n\n")}\n`
    : "";
}

const headers = {
  accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN && {
    authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  }),
};
/** GitHub's answer, or undefined if there is nothing there. Other errors stop the run. */
async function ask(path) {
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    headers,
  });
  if ([404, 409, 422, 451].includes(response.status)) return undefined;
  if (!response.ok)
    throw new Error(`GitHub answered ${response.status} for ${path}.`);
  return response.json();
}
const cache = new Map();
const once = (path) => {
  if (!cache.has(path)) cache.set(path, ask(path));
  return cache.get(path);
};

const textOf = (file) => Buffer.from(file.content, "base64").toString("utf8");

/** @returns {Promise<Repo | undefined>} */
export async function look({ repo, path, commit, install }) {
  const info = await once(repo);
  if (!info) return undefined;
  const plugin = parseCommand(install?.command)?.plugin;
  /** How the marketplace installs the theme, which can change while its folder doesn't. */
  const entry = async (at) => {
    const file = await once(
      `${repo}/contents/.claude-plugin/marketplace.json?ref=${encodeURIComponent(at)}`,
    );
    if (!file) return "none";
    try {
      const { plugins, metadata } = JSON.parse(textOf(file));
      return JSON.stringify([
        plugins.filter((p) => p.name === plugin),
        metadata?.pluginRoot,
      ]);
    } catch {
      return "broken";
    }
  };
  const version = async (at) => {
    const query = new URLSearchParams({ sha: at, per_page: "1" });
    if (path) query.set("path", path);
    return (await once(`${repo}/commits?${query}`))?.[0]?.sha;
  };
  const license = await once(`${repo}/license`);
  return {
    name: info.full_name,
    archived: info.archived,
    license: license ? licenseOf(textOf(license)) : "none",
    checkedVersion: await version(commit),
    latestVersion: await version(info.default_branch),
    ...(plugin && {
      checkedEntry: await entry(commit),
      latestEntry: await entry(info.default_branch),
    }),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const root = resolve("..");
  const results = [];
  for (const folder of listFolders(root)) {
    const data = JSON.parse(
      readFileSync(join(root, "creators", folder, "theme.json"), "utf8"),
    );
    results.push({ folder, data, result: compare(data, await look(data)) });
  }
  const text = report(results);
  if (process.argv[2]) writeFileSync(process.argv[2], text);
  console.log(text || `${results.length} listings are up to date.`);
}
