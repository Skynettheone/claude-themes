import type { APIRoute } from "astro";
import { families, themes } from "@/lib/catalog";
import { listingPath, listings } from "@/lib/creators";
import { repo } from "@/lib/model";
import { docs, familyHeading, palettes } from "@/lib/seo";

export const GET: APIRoute = ({ site }) => {
  const link = (name: string, path: string) =>
    `- [${name}](${new URL(path, site).href})`;
  const lines = [
    "# Claude Themes",
    "",
    `> A community-maintained library of ${themes.length} Claude Code themes in ${families.length} families. Each theme page lists its supported platforms, previews, colors, install command, and plugin source.`,
    "",
    "## Library",
    "",
    link("Themes made by creators, many of them animated", "/creators/"),
    link("All Claude Code themes", "/"),
    link("Claude Code terminal themes", "/terminal-themes/"),
    link("Claude desktop themes", "/desktop-themes/"),
    link("Dark themes for Claude Code", "/dark-themes/"),
    link("Light themes for Claude Code", "/light-themes/"),
    link("Browse theme families", "/families/"),
    link("Source repository", repo),
    link("Full reference with every theme", "/llms-full.txt"),
    "",
    "## Guides",
    "",
    link(
      "How to change your Claude Code theme",
      "/guides/change-claude-code-theme/",
    ),
    link(
      "Anthropic's theme-examples plugin: 20 animated desktop backdrops",
      "/guides/theme-examples-plugin/",
    ),
    link("Install and switch themes", "/install/"),
    link("Add your theme, or request a color theme", "/contribute/"),
    "",
    "## Official Claude Code documentation",
    "",
    ...Object.values(docs).map(({ label, url }) => `- [${label}](${url})`),
    "",
    "## Themes by creators",
    "",
    "These themes are made, hosted and maintained by the people named, not by Claude Themes.",
    "",
    ...listings.map((l) =>
      link(`${l.name} by ${l.creator.name}`, listingPath(l)),
    ),
    "",
    "## Families",
    "",
    ...families.map((f) => link(familyHeading(f), "/families/" + f.id + "/")),
    ...palettes.map((p) =>
      link(`${p.name} themes for Claude Code`, "/palettes/" + p.id + "/"),
    ),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
