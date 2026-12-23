// Looks at the repositories of the creators' themes and reports what the owner should act
// on: a repository that is gone or moved, another license, or a plugin that now installs
// from somewhere else. It reads public pages only, so it needs no GitHub token.
// known-creators.json is written by scripts/build-monitor.mjs.
import { installEntry, licenseOf } from "../../scripts/creators/source.mjs";

const licenseNames = ["LICENSE", "LICENSE.md", "LICENSE.txt", "LICENCE"];

/** The repositories to look at on a day. Each has its turn once a week. */
export const turnOf = (repositories, date) =>
  repositories.filter((_, i) => i % 7 === date.getUTCDay());

/**
 * @param {{ repo: string, commit: string, plugins: string[], themes: string[] }} known
 *   A listed repository, the version that was checked and the plugins people install.
 * @param {(url: string, init?: RequestInit) => Promise<Response>} get
 * @returns {Promise<string[]>} What changed, in words.
 */
export async function checkRepository({ repo, commit, plugins, themes }, get) {
  const label = `${repo} (${themes.length === 1 ? themes[0] : themes.length + " themes"})`;
  // The address git itself uses. It asks for a login when there is no public repository.
  const page = await get(
    `https://github.com/${repo}/info/refs?service=git-upload-pack`,
    { redirect: "manual" },
  );
  // Only the status matters, so the list of branches isn't read.
  page.body?.cancel().catch(() => {});
  if ([401, 404, 410, 451].includes(page.status))
    return [
      `${label}: the repository is gone or private. Remove its listings.`,
    ];
  if (page.status >= 300 && page.status < 400) {
    const moved = new URL(
      page.headers.get("location") ?? "/",
      "https://github.com",
    ).pathname
      .slice(1)
      .replace(/\/info\/refs$/, "");
    return [`${label}: the repository moved to ${moved}. Change "repo".`];
  }
  if (!page.ok) throw new Error(`GitHub answered ${page.status}`);

  /** A file's text at a version, or undefined when it isn't there. */
  const read = async (at, path) => {
    const response = await get(
      `https://raw.githubusercontent.com/${repo}/${at}/${path}`,
    );
    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return response.text();
  };
  const problems = [];
  for (const name of licenseNames) {
    const before = await read(commit, name);
    if (before === undefined) continue;
    const now = await read("HEAD", name);
    const kind = (text) => (text ? (licenseOf(text) ?? "unknown") : "none");
    if (kind(now) !== kind(before))
      problems.push(
        `${label}: the license changed from ${kind(before)} to ${kind(now)}. Check that we may still show the pictures.`,
      );
    break;
  }
  if (plugins.length) {
    const file = ".claude-plugin/marketplace.json";
    const [before, now] = await Promise.all([
      read(commit, file),
      read("HEAD", file),
    ]);
    const changed = plugins.filter(
      (plugin) => installEntry(before, plugin) !== installEntry(now, plugin),
    );
    if (changed.length)
      problems.push(
        `${label}: ${changed.join(", ")} now installs in another way. Check the listings again.`,
      );
  }
  return problems;
}

/** Checks the day's repositories. One that can't be read is reported, not passed over. */
export async function checkCreators(repositories, date, get) {
  const results = await Promise.all(
    turnOf(repositories, date).map((known) =>
      checkRepository(known, get).catch((error) => [
        `${known.repo}: couldn't be checked (${error.message}). It is tried again next week.`,
      ]),
    ),
  );
  return results.flat();
}
