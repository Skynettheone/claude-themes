import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { previewPath, type Theme } from "./model";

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

export const themes: Theme[] = marketplace.plugins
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
        const variants = ["light", "dark"].map(appearance =>
          JSON.parse(read("terminal/github/github-" + appearance + "-default/windows-terminal.json"))
        );
        colors = ["background", "blue", "green", "red"].flatMap(key =>
          variants.map(variant => variant[key])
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
    for (const platform of terminal ? ["desktop", "terminal"] : ["desktop"])
      if (!existsSync(resolve(root, "." + previewPath(theme, platform))))
        throw new Error("Missing " + platform + " preview for " + slug);
    return theme;
  })
  .sort(
    (a, b) =>
      a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug),
  );

if (new Set(themes.map((t) => t.slug)).size !== themes.length)
  throw new Error("Duplicate theme slug");
export const families = [...new Set(themes.map((t) => t.family))]
  .map((id) => ({
    id,
    name: familyNames.get(id) ?? id,
    themes: themes.filter((t) => t.family === id),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
