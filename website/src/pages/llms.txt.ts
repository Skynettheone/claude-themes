import type { APIRoute } from "astro";
import { families, themes } from "../lib/catalog";
import { repo } from "../lib/model";

export const GET: APIRoute = ({ site }) => {
  const link = (name: string, path: string) =>
    `- [${name}](${new URL(path, site).href})`;
  const lines = [
    "# Claude Themes",
    "",
    `> A community-maintained library of ${themes.length} Claude Code themes in ${families.length} families. Each theme page lists its supported platforms, previews, install command, and plugin source.`,
    "",
    "## Library",
    "",
    link("All Claude themes", "/"),
    link("Claude terminal themes", "/terminal-themes/"),
    link("Install and switch themes", "/install/"),
    link("Browse theme families", "/families/"),
    link("Contribute a theme", "/contribute/"),
    link("Source repository", repo),
    link("Full reference with every theme", "/llms-full.txt"),
    "",
    "## Families",
    "",
    ...families.map((f) => link(f.name, "/families/" + f.id + "/")),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
