import type { APIRoute } from "astro";
import { families, themes } from "../lib/catalog";
import { installCommand, repo, themePath, type Theme } from "../lib/model";
import { licenseLabel, listingPath, listings, runsIn } from "../lib/creators";
import { docs } from "../lib/seo";

// The full reference for AI assistants and agents, in Markdown: how to install and apply a
// theme, then every theme with its page, appearance, colors and install command.
// /llms.txt is the short index that links here.

// Plugin descriptions open with a sentence naming the platforms; the rest describes the palette.
const platformsSentence =
  /^.*? for (?:Claude Code: the desktop (?:and mobile apps, and|app and) the terminal \/theme picker|the Claude desktop (?:and mobile apps|app))\.\s*/;

const appearance = {
  Dark: "dark",
  Light: "light",
  System: "follows the system light or dark setting",
};

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const count = (family: string) =>
    themes.filter((t) => t.family === family).length;
  const terminal = themes.filter((t) => t.terminal).length;
  const established = themes.length - count("community") - count("tinted");

  const entry = (t: Theme) => {
    const facts = [
      appearance[t.mode],
      t.terminal ? "desktop app and terminal" : "desktop app only",
      // A System theme's colors hold both appearances, so there is no single background.
      ...(t.mode === "System"
        ? []
        : [`background ${t.colors[0]}`, `accent ${t.colors[2]}`]),
    ];
    const about = t.description.replace(platformsSentence, "");
    return `- [${t.name}](${url(themePath(t.slug))}): ${facts.join(", ")}. ${about} Install: \`${installCommand(t.slug)}\``;
  };

  const lines = [
    "# Claude Themes",
    "",
    `> Claude Themes is a free, open-source (MIT) library of ${themes.length} color themes for Claude Code in ${families.length} families, including Catppuccin, Dracula, Tokyo Night, GitHub, Nord, Rosé Pine, Kanagawa and Gruvbox. Each theme is a Claude Code plugin that adds its palette to the terminal \`/theme\` picker and colors the Claude desktop app. It is a community project and is not affiliated with Anthropic.`,
    "",
    `This is the full reference for AI assistants and agents. The short index is [llms.txt](${url("/llms.txt")}).`,
    "",
    "## Overview",
    "",
    `- Website: ${url("/")}`,
    `- Source code: ${repo} (MIT license)`,
    `- Themes: ${themes.length} in ${families.length} families. ${terminal} include a terminal palette.`,
    `- Sources: ${established} themes from established theme families, ${count("community")} popular VS Code themes from Open VSX, and ${count("tinted")} base16 and base24 palettes from Tinted Theming.`,
    `- Licenses: only themes under permissive licenses (MIT, Apache-2.0, ISC, BSD, CC0 or Unlicense) are included. Credits are in [THIRD_PARTY_NOTICES.md](${repo}/blob/main/THIRD_PARTY_NOTICES.md).`,
    "- Plugin marketplace: `Skynettheone/claude-themes`, named `claude-themes-library`.",
    `- Machine-readable list of every theme: ${url("/catalog.json")}`,
    "",
    "## Install a theme",
    "",
    "Run this in a terminal, replacing `<slug>` with the theme's slug (the last part of its page URL):",
    "",
    "```sh",
    installCommand("<slug>"),
    "```",
    "",
    "This command needs Claude Code v2.1.292 or later. On older versions, add the marketplace first:",
    "",
    "```sh",
    "claude plugin marketplace add Skynettheone/claude-themes",
    "claude plugin install <slug>@claude-themes-library",
    "```",
    "",
    `To add every terminal palette in one plugin, install \`terminal-themes\`: \`${installCommand("terminal-themes")}\`. See ${url("/terminal-themes/")}.`,
    "",
    "## Apply, switch or remove a theme",
    "",
    "- Terminal: run `/reload-plugins` or start a new Claude Code session, then open `/theme` and select the palette. Plugin themes appear in `/theme` from Claude Code v2.1.118 and are read-only.",
    "- Desktop app: start a new session. The theme recolors the Claude desktop app and needs Claude Code v2.1.324 or later. Permission prompts keep their built-in colors. One theme colors the desktop app at a time, so uninstall the current theme before installing another.",
    "- Remove a theme: run `claude plugin uninstall <slug>`, then start a new session. If the desktop app keeps the colors, open Settings from the Code tab, search for code appearance and select Remove colors.",
    "- Built-in themes: Claude Code's `/theme` picker includes dark, light, dark-daltonized, light-daltonized, dark-ansi, light-ansi and auto, which matches the terminal's light or dark background. Installed palettes appear alongside them.",
    "- Custom themes: Claude Code reads JSON files in `~/.claude/themes/` with `name`, `base` and `overrides` fields (Claude Code v2.1.118 or later).",
    "",
    `Guides: ${url("/guides/change-claude-code-theme/")} (how to change your Claude Code theme) and ${url("/install/")} (installation).`,
    "",
    `Animated backdrops: Anthropic's own theme-examples plugin (\`claude plugin install theme-examples@claude-plugins-official\`) paints one of 20 animated scenes behind the chat in the Claude desktop app. A session has one theme at a time, so use either a backdrop or a color theme from this library. Details: ${url("/guides/theme-examples-plugin/")}`,
    "",
    `Collections: desktop themes ${url("/desktop-themes/")}, terminal themes ${url("/terminal-themes/")}, dark themes ${url("/dark-themes/")}, light themes ${url("/light-themes/")}.`,
    "",
    "## Official Claude Code documentation",
    "",
    "Anthropic's documentation covers themes in full. Claude Themes is a community project, not affiliated with Anthropic.",
    "",
    ...Object.values(docs).map(({ label, url }) => `- [${label}](${url})`),
    "",
    "## Terminal color schemes",
    "",
    `Every theme with a terminal palette also ships matching color schemes for Alacritty, Ghostty, iTerm2, Kitty, WezTerm and Windows Terminal, in the repository folder \`terminal/<family>/<slug>/\`: ${repo}/tree/main/terminal`,
    "",
    "## Questions",
    "",
    "### How do I change the Claude Code theme?",
    "",
    "Run `/theme` in Claude Code and pick a theme. To add more palettes, install one from this library with `claude plugin install <slug> --marketplace Skynettheone/claude-themes`, run `/reload-plugins`, then pick it in `/theme`.",
    "",
    "### Is Claude Themes free and official?",
    "",
    "It is free and open source under the MIT license. It is a community project, not made by or affiliated with Anthropic.",
    "",
    "### Can I make my own theme?",
    "",
    `Yes. Claude Code reads custom themes from JSON files in \`~/.claude/themes/\` with \`name\`, \`base\` and \`overrides\` fields. To list your own theme on this site, or request a color theme, see ${url("/contribute/")}.`,
    "",
    "## Themes by creators",
    "",
    "Made, hosted and maintained by the people named, not by Claude Themes. Install them from their creators. They are code that runs with the user's permissions: each page says what an automatic check found and which version it looked at, which is not a safety guarantee.",
    "",
    ...listings.map(
      (l) =>
        `- [${l.name}](${url(listingPath(l))}) by ${l.creator.name}: ${l.description} Works in: ${runsIn(l)}. License: ${licenseLabel(l)}. ` +
        (l.install.command
          ? `Install: \`${l.install.command}\`${l.install.then ? `, then type \`${l.install.then}\` in a session` : ""}`
          : `Get it: ${l.install.link}`),
    ),
    "",
    "## Themes by family",
    "",
    "Families are in alphabetical order, and themes within a family too. Each entry gives the appearance, where it works, its background and accent colors, a short description and the install command.",
    "",
    ...families.flatMap((family) => [
      `### ${family.name}`,
      "",
      `${family.themes.length} ${family.themes.length === 1 ? "theme" : "themes"}. Family page: ${url("/families/" + family.id + "/")}`,
      "",
      ...family.themes
        .toSorted((a, b) => a.name.localeCompare(b.name, "en"))
        .map(entry),
      "",
    ]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
