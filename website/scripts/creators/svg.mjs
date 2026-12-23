// Creators' SVGs are served from our own address, so they may hold drawing and motion only.
// Everything is refused unless it is on a list here: elements, links and styles.

const elements = new Set(
  `svg g defs symbol use switch title desc metadata style
   path rect circle ellipse line polyline polygon text tspan textPath
   linearGradient radialGradient stop pattern clipPath mask marker
   animate animateTransform animateMotion mpath set
   filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix
   feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB
   feFuncG feFuncR feGaussianBlur feMerge feMergeNode feMorphology feOffset fePointLight
   feSpecularLighting feSpotLight feTile feTurbulence`.split(/\s+/),
);
const tag = /<(\/?)([^\s/>"'<]+)((?:"[^"]*"|'[^']*'|[^"'<>])*)>/g;
const attribute = /([^\s=/"'<>]+)\s*=\s*("[^"]*"|'[^']*')/g;

/** Problems in CSS or in an attribute's value. */
function checkStyle(css, where) {
  if (/\\/.test(css)) return [`Remove the backslash in ${where}.`];
  if (/@import|image-set\(|\bimage\(|expression\(|javascript:/i.test(css))
    return [`Remove the import or outside picture in ${where}.`];
  for (const [, target] of css.matchAll(/url\(\s*["']?\s*([^"')\s]*)/gi))
    if (!target.startsWith("#"))
      return [`In ${where}, url() may only point to a part of the picture.`];
  return [];
}

/**
 * Everything in an SVG that isn't plain drawing or motion.
 * @param {string} source
 * @returns {string[]}
 */
export function checkSvg(source) {
  // A comment that starts inside CDATA would hide what comes after it from the checks below.
  if (/<!\[CDATA\[/.test(source)) return ["Remove the CDATA sections."];
  const text = source
    .replace(/^\uFEFF?\s*<\?xml\s[^?<>]*\?>/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
  if (!/^<svg[\s>]/.test(text) || !/<\/svg>$/.test(text))
    return ["This file isn't an SVG picture."];
  const problems = new Set();
  for (const [, closing, name, rest] of text.matchAll(tag)) {
    if (!elements.has(name)) {
      problems.add(
        `Remove <${name}>. A preview may only hold shapes and motion.`,
      );
      continue;
    }
    if (closing) continue;
    for (const [, key, quoted] of rest.matchAll(attribute)) {
      const value = quoted.slice(1, -1).trim();
      const plain = key.split(":").at(-1).toLowerCase();
      if (plain.startsWith("on"))
        problems.add(`Remove ${key} from <${name}>. A preview can't run code.`);
      else if (
        ["href", "src", "base"].includes(plain) &&
        !value.startsWith("#")
      )
        problems.add(
          `In <${name}>, ${key} may only point to a part of the picture.`,
        );
      else if (
        plain === "attributename" &&
        /^(on|(.*:)?(href|src)$)/i.test(value)
      )
        problems.add(`Remove the animation of ${value} from <${name}>.`);
      else if (/&#/.test(value))
        problems.add(`Write ${key} in <${name}> without character codes.`);
      else
        for (const p of checkStyle(value, `<${name} ${key}>`)) problems.add(p);
    }
    // XML needs every value in quotes; anything else could hide from the checks above.
    if (rest.replace(attribute, "").replace(/\/$/, "").trim())
      problems.add(`Put every value of <${name}> in quotes.`);
  }
  for (const [, css] of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style\s*>/g)) {
    if (css.includes("&"))
      problems.add("Remove the character codes in <style>.");
    for (const p of checkStyle(css, "<style>")) problems.add(p);
  }
  if (/[<]/.test(text.replace(tag, "")))
    problems.add("Remove document types and instructions, such as <!DOCTYPE>.");
  return [...problems];
}
