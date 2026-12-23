// Finds a plugin in a folder, and what could make the installed plugin differ from the files
// that were checked.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const manifest = ".claude-plugin/plugin.json";
const inside = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true }).map(
    (entry) => ({
      entry,
      name: relative(folder, join(entry.parentPath, entry.name)),
    }),
  );
export const filesIn = (folder) => inside(folder).map(({ name }) => name);
export const linksIn = (folder) =>
  inside(folder)
    .filter(({ entry }) => entry.isSymbolicLink())
    .map(({ name }) => name);

/** The folders that hold a plugin, at most two levels down. */
export function pluginsIn(folder, depth = 2) {
  if (existsSync(join(folder, manifest))) return [folder];
  if (!depth) return [];
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== ".git")
    .map((entry) => entry.name)
    .sort()
    .flatMap((name) => pluginsIn(join(folder, name), depth - 1));
}

// Windows and macOS would load Hooks/ as hooks/, but the check runs on Linux and wouldn't.
const loaded = new Set([
  ".claude-plugin",
  ".mcp.json",
  ".lsp.json",
  "agents",
  "bin",
  "commands",
  "hooks",
  "monitors",
  "output-styles",
  "settings.json",
  "skills",
  "themes",
  "workflows",
]);
/**
 * Parts of a plugin that its report wouldn't show.
 * @param {string} folder
 * @param {string[]} files Paths inside it.
 * @returns {string[]}
 */
export function hiddenParts(folder, files) {
  let data;
  try {
    data = JSON.parse(readFileSync(join(folder, manifest), "utf8"));
  } catch {
    return [`${manifest} isn't valid JSON.`];
  }
  const problems = [];
  const others = data?.dependencies;
  if (others && Object.keys(others).length)
    problems.push(
      `This plugin installs other plugins too: ${JSON.stringify(others)}. Only a plugin that works on its own can be listed.`,
    );
  for (const name of new Set(files.map((file) => file.split("/")[0])))
    if (!loaded.has(name) && loaded.has(name.toLowerCase()))
      problems.push(`Rename ${name} to ${name.toLowerCase()}.`);
  return problems;
}
