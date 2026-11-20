import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { platformsOf, previewPath, type Theme } from "@/lib/model";

export const root = resolve(process.cwd(), "..");
function read(path: string) {
  return readFileSync(resolve(root, path), "utf8");
}
const marketplace = JSON.parse(read(".claude-plugin/marketplace.json")) as {
  plugins: {
    name: string;
    source: string;
    description: string;
    keywords: string[];
  }[];
};
const familyNames = new Map<string, string>();
for (const match of read("THIRD_PARTY_NOTICES.md").matchAll(
  /^- \*\*(.+?)\*\* \(`themes\/([\w-]+)\/`\)/gm,
)) {
  familyNames.set(match[2], match[1]);
}
familyNames.set("community", "Open VSX");

const listed: Theme[] = marketplace.plugins
  .filter((p) => p.source.startsWith("./themes/"))
  .map((plugin) => {
    const slug = plugin.name;
    const family = plugin.source.split("/")[2];
    if (
      !/^[a-z0-9-]+$/.test(slug) ||
      plugin.source !== "./themes/" + family + "/" + slug ||
      !/^[a-z0-9-]+$/.test(family)
    )
      throw new Error("Invalid theme path for " + slug);
    const terminal = plugin.keywords.includes("terminal");
    let name: string, colors: string[], mode: Theme["mode"];
    if (terminal) {
      const spec = JSON.parse(
        read(plugin.source + "/themes/" + slug + ".json"),
      );
      const scheme = JSON.parse(
        read("terminal/" + family + "/" + slug + "/windows-terminal.json"),
      );
      name = spec.name;
      const appearance = spec.base.split("-")[0];
      if (!["dark", "light"].includes(appearance))
        throw new Error("Unknown appearance for " + slug);
      mode = appearance === "light" ? "Light" : "Dark";
      colors = [
        scheme.background,
        scheme.foreground,
        spec.overrides.claude,
        scheme.red,
        scheme.yellow,
        scheme.green,
        scheme.cyan,
        scheme.purple,
      ];
    } else {
      // Desktop-only plugins declare their palette in the desktop registration hook.
      const hook = read(plugin.source + "/hooks/register.ts");
      const field = (key: string) =>
        hook.match(new RegExp('"' + key + '"\\s*:\\s*"([^"]+)"'))?.[1] ?? "";
      name = field("label");
      mode =
        plugin.keywords.includes("dark") && plugin.keywords.includes("light")
          ? "System"
          : plugin.keywords.includes("dark")
            ? "Dark"
            : "Light";
      colors = [
        "gray-0",
        "gray-900",
        "role-accent-fill",
        "role-accent-300",
        "role-accent-400",
        "role-accent-600",
        "role-accent-800",
        "role-accent-850",
      ].map(field);
      if (slug === "github-auto") {
        const variants = ["light", "dark"].map((appearance) =>
          JSON.parse(
            read(
              "terminal/github/github-" +
                appearance +
                "-default/windows-terminal.json",
            ),
          ),
        );
        colors = ["background", "blue", "green", "red"].flatMap((key) =>
          variants.map((variant) => variant[key]),
        );
      }
    }
    if (!name || colors.some((color) => !/^#[a-f0-9]{6}$/i.test(color)))
      throw new Error("Invalid theme palette or name for " + slug);
    const theme = {
      slug,
      family,
      familyName: familyNames.get(family) ?? family,
      name,
      terminal,
      colors,
      mode,
      description: plugin.description,
    };
    for (const platform of platformsOf(theme))
      if (!existsSync(resolve(root, "." + previewPath(theme, platform))))
        throw new Error("Missing " + platform + " preview for " + slug);
    return theme;
  });

// A theme's source: its family, or its extension for Open VSX themes. Tinted palettes stand alone.
const sources = new Map<Theme, { key: string; name: string }>();
for (const theme of listed) {
  const extension =
    theme.family === "community" &&
    theme.description.match(/ From (.+) \(([\w.-]+)\)\.$/);
  sources.set(
    theme,
    extension
      ? {
          key: "extension:" + extension[2],
          // "Lynx Theme Pro + (Icons)" -> "Lynx Theme Pro".
          name: extension[1].replace(/\s*\+?\s*\([^)]*\)$/, "") || extension[1],
        }
      : theme.family === "tinted"
        ? { key: "palette:" + theme.slug, name: theme.name }
        : { key: theme.family, name: theme.familyName },
  );
}
const sourceOf = (theme: Theme) => sources.get(theme)!;

// The "Recommended" order (the marketplace publishes no install counts, so this isn't
// popularity). Sources keep the catalog's hand-picked ranking but are dealt out like cards:
// each main theme first, its opposite-appearance partner eight places later, then the rest,
// so early pages mix families and light and dark themes.
function popular(list: Theme[]) {
  const groups = Map.groupBy(list, (t) => sourceOf(t).key);
  const score = new Map<Theme, number>();
  [...groups.values()].forEach((members, index) => {
    const [lead, ...rest] = members.toSorted(
      (a, b) => Number(b.terminal) - Number(a.terminal),
    );
    const partner = rest.find(
      (t) => t.mode !== lead.mode && t.mode !== "System",
    );
    [
      lead,
      ...(partner ? [partner] : []),
      ...rest.filter((t) => t !== partner),
    ].forEach((t, rank) => score.set(t, index + 8 * rank));
  });
  return list.toSorted((a, b) => score.get(a)! - score.get(b)!);
}
// Official families, then Open VSX themes, then Tinted Theming palettes.
export const themes = [
  ...popular(listed.filter((t) => !["community", "tinted"].includes(t.family))),
  ...popular(listed.filter((t) => t.family === "community")),
  ...listed.filter((t) => t.family === "tinted"),
];

if (new Set(themes.map((t) => t.slug)).size !== themes.length)
  throw new Error("Duplicate theme slug");
export const families = [...new Set(themes.map((t) => t.family))]
  .map((id) => ({
    id,
    name: familyNames.get(id) ?? id,
    themes: themes.filter((t) => t.family === id),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

/** The theme's family or extension, itself included, in recommended order. */
export function groupOf(theme: Theme) {
  const source = sourceOf(theme);
  return {
    name: source.name,
    themes: themes.filter((t) => sourceOf(t).key === source.key),
  };
}

/** The other themes from the theme's family or extension, in recommended order. */
export function variantsOf(theme: Theme) {
  const source = sourceOf(theme);
  return {
    name: source.name,
    family: source.key === theme.family ? theme.family : undefined,
    themes: themes.filter((t) => t !== theme && sourceOf(t).key === source.key),
  };
}

// OKLab, so distances follow perceived color difference rather than RGB.
function oklab(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const labs = new Map(themes.map((t) => [t, t.colors.map(oklab)]));
// Order: background, foreground, accent, red, yellow, green, cyan, purple. Background and
// accent define a theme's feel, so they weigh most.
const weights = [3, 1, 2, 0.5, 0.5, 0.5, 0.5, 0.5];
function distance(a: Theme, b: Theme) {
  const [x, y] = [labs.get(a)!, labs.get(b)!];
  return weights.reduce(
    (sum, weight, i) =>
      sum + weight * Math.hypot(...x[i].map((v, j) => v - y[i][j])),
    0,
  );
}

/** The closest palettes with the same appearance, at most one per source. */
export function similarTo(theme: Theme, count = 4) {
  if (!theme.terminal) return [];
  const seen = new Set([sourceOf(theme).key]);
  const nearest: Theme[] = [];
  for (const t of themes
    .filter((t) => t.terminal && t.mode === theme.mode)
    .map((t) => ({ t, d: distance(theme, t) }))
    .sort((a, b) => a.d - b.d)
    .map(({ t }) => t)) {
    const key = sourceOf(t).key;
    if (seen.has(key)) continue;
    seen.add(key);
    nearest.push(t);
    if (nearest.length === count) break;
  }
  return nearest;
}
