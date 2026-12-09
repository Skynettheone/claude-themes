// Finds the scripts in an HTML page. Shared by the build, the live check and the monitor
// Worker, so all three agree on which scripts count.

// Script types a browser runs or acts on. Anything else, such as application/ld+json,
// is a data block: the browser never runs it, so it can't carry an attack, and it
// changes whenever page content does.
const runnableTypes = new Set([
  "",
  "module",
  "importmap",
  "speculationrules",
  "text/javascript",
  "application/javascript",
  "application/ecmascript",
  "application/x-javascript",
  "application/x-ecmascript",
  "text/ecmascript",
  "text/jscript",
  "text/livescript",
  "text/x-javascript",
  "text/x-ecmascript",
]);

const attribute = (attributes, name) => {
  const match = attributes.match(
    new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"),
  );
  return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
};

// Every script the browser would run: { src } for external ones, { body } for inline.
export function pageScripts(html) {
  const scripts = [];
  for (const [, attributes, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    const type = (attribute(attributes, "type") ?? "").trim().toLowerCase();
    if (!runnableTypes.has(type)) continue;
    const src = attribute(attributes, "src");
    scripts.push(src ? { src } : { body });
  }
  return scripts;
}
