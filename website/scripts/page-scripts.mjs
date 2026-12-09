// Finds the scripts in an HTML page. Shared by the build, the live check and the monitor
// Worker, so all three agree on which scripts count.

// Script types that hold data the browser never runs. They can't carry an attack, and
// JSON-LD changes whenever page content does. Every other type, including ones this
// check can't read, counts as a script.
const dataTypes = new Set(["application/ld+json", "application/json"]);

// The first value of an attribute, matched only at an attribute boundary so that
// data-type or data-src don't count as type or src.
const attribute = (attributes, name) => {
  const match = attributes.match(
    new RegExp(
      `(?:^|[\\s/])${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
      "i",
    ),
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
    if (dataTypes.has(type)) continue;
    const src = attribute(attributes, "src");
    scripts.push(src ? { src } : { body });
  }
  return scripts;
}
