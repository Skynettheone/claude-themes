// Finds the scripts in an HTML page. Shared by the build, the live check and the monitor
// Worker, so all three agree on which scripts count.

// Script types that hold data the browser never runs. They can't carry an attack, and
// JSON-LD changes whenever page content does. Every other type, including ones this
// check can't read, counts as a script.
const dataTypes = new Set(["application/ld+json", "application/json"]);

const isSpace = (char) => /[\t\n\f\r /]/.test(char);

// Reads the attributes of the tag that starts at `start`, the way a browser's tokenizer
// does: in order, respecting quotes, keeping the first of any repeated name. Returns the
// attributes and the index just past the tag's closing ">".
function readTag(html, start) {
  const attributes = new Map();
  let i = start;
  while (i < html.length) {
    while (i < html.length && isSpace(html[i])) i++;
    if (i >= html.length || html[i] === ">") return { attributes, end: i + 1 };
    let name = "";
    while (i < html.length && !isSpace(html[i]) && !"=>".includes(html[i]))
      name += html[i++];
    while (i < html.length && /\s/.test(html[i])) i++;
    let value = "";
    if (html[i] === "=") {
      i++;
      while (i < html.length && /\s/.test(html[i])) i++;
      const quote = html[i];
      if (quote === '"' || quote === "'") {
        const close = html.indexOf(quote, i + 1);
        value = html.slice(i + 1, close === -1 ? html.length : close);
        i = close === -1 ? html.length : close + 1;
      } else {
        while (i < html.length && !/[\s>]/.test(html[i])) value += html[i++];
      }
    }
    name = name.toLowerCase();
    if (name && !attributes.has(name)) attributes.set(name, value);
  }
  return { attributes, end: html.length };
}

// Every script the browser would run: { src } for external ones, { body } for inline.
export function pageScripts(html) {
  const scripts = [];
  const opening = /<script(?=[\s/>])/gi;
  for (let match; (match = opening.exec(html));) {
    const { attributes, end } = readTag(html, match.index + match[0].length);
    const closing = /<\/script(?=[\s/>])/gi;
    closing.lastIndex = end;
    const close = closing.exec(html);
    const body = html.slice(end, close ? close.index : html.length);
    opening.lastIndex = close ? close.index : html.length;
    const type = (attributes.get("type") ?? "").trim().toLowerCase();
    if (dataTypes.has(type)) continue;
    const src = attributes.get("src");
    scripts.push(src ? { src } : { body });
  }
  return scripts;
}
