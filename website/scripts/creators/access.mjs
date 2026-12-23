// What a theme can access, read from the report of `claude plugin validate --json`. Themes are
// code, so everything the plugin ships counts, not only its scene: a theme that just sets
// colors can still carry a shell hook. Whatever we don't recognize is reported as "unknown".
import { accessKinds } from "./rules.mjs";

/** The first pattern that matches decides. @type {[RegExp, string][]} */
const calls = [
  [/^(theme|ui|store|state|clock|plugin|audio)\./, "look"],
  [/^command\.register$/, "look"],
  [/^(session\.|agent\.list$)/, "session"],
  [/^(prompt\.|command\.)/, "chat"],
  [/^tool\.register$/, "skills"],
  [/^fs\.(read|readBytes|list|exists|stat)$/, "files"],
  [/^(env\.get|settings\.read|config\.list|config\.get)$/, "files"],
  [/^(fs|process)\./, "run"],
  [/^http\./, "network"],
];
/** @type {[RegExp, string][]} */
const events = [
  [/^session\.(start|end|attach|detach)$/, "look"],
  [/^(ui\.|command\.run$|engine\.create$)/, "look"],
  [/^session\.(measure|state)$/, "session"],
  [/^(session|prompt|tool|turn|agent|config|classic)\./, "chat"],
];
// What a plugin can ship besides its modules.
const shipped = {
  modules: "look",
  themes: "look",
  skills: "skills",
  agents: "skills",
  commands: "skills",
  outputStyles: "skills",
  workflows: "skills",
  hooks: "run",
  mcpServers: "run",
  lspServers: "run",
  monitors: "run",
  bin: "run",
};
const kindOf = (name, table) =>
  table.find(([pattern]) => pattern.test(name))?.[1] ?? "unknown";
const isEmpty = (value) =>
  value === undefined ||
  value === null ||
  value === false ||
  (typeof value === "object" && Object.keys(value).length === 0);

/**
 * @param {any} report The parsed report.
 * @returns {string[]} Access kinds, from least to most.
 */
export function accessOf(report) {
  const found = new Set(["look"]);
  if (!report?.success || !report.provides) found.add("unknown");
  for (const [part, items] of Object.entries(report?.provides ?? {}))
    if (!isEmpty(items)) found.add(shipped[part] ?? "unknown");
  // `runs` lists places where the plugin starts a program in a less obvious way.
  for (const items of Object.values(report?.runs ?? {}))
    if (!isEmpty(items)) found.add("run");
  if (!isEmpty(report?.hosts?.named)) found.add("network");

  let read = 0;
  for (const content of report?.contents ?? []) {
    if (!isEmpty(content.wasm)) found.add("unknown");
    for (const { uses } of content.modules ?? []) {
      if (!uses) continue;
      read++;
      for (const call of uses.calls ?? []) found.add(kindOf(call, calls));
      for (const event of uses.events ?? []) found.add(kindOf(event, events));
      if (!isEmpty(uses.env?.reads)) found.add("files");
      if (!isEmpty(uses.env?.writes)) found.add("run");
      if (!isEmpty(uses.hosts?.named)) found.add("network");
    }
  }
  if (read < (report?.provides?.modules?.length ?? 0)) found.add("unknown");
  return accessKinds.filter((kind) => found.has(kind));
}
