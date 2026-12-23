// Search and answer-engine content built from the catalog: palette notes, upstream credits,
// related palettes across collections, and the shared wording for titles and FAQs.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { families, root, themes } from "@/lib/catalog";
import { fold, installCommand, type Theme } from "@/lib/model";

/** Anthropic's Claude Code documentation on themes, cited wherever the site states its facts. */
export const docs = {
  theme: {
    label: "Match the color theme",
    url: "https://code.claude.com/docs/en/terminal-config#match-the-color-theme",
  },
  customTheme: {
    label: "Create a custom theme",
    url: "https://code.claude.com/docs/en/terminal-config#create-a-custom-theme",
  },
  commands: {
    label: "Commands, including /theme and /config",
    url: "https://code.claude.com/docs/en/commands",
  },
  pluginThemes: {
    label: "Themes in plugins",
    url: "https://code.claude.com/docs/en/plugins/components#themes-and-output-styles",
  },
  installPlugins: {
    label: "Install plugins",
    url: "https://code.claude.com/docs/en/plugins/install",
  },
  pluginCli: {
    label: "Plugin command reference",
    url: "https://code.claude.com/docs/en/plugins/cli-reference",
  },
  desktopColors: {
    label: "Change the colors of the Desktop app",
    url: "https://code.claude.com/docs/en/plugins/mods/interface#change-the-colors-of-the-desktop-app",
  },
  backdrop: {
    label: "Put a backdrop behind the conversation",
    url: "https://code.claude.com/docs/en/plugins/mods/interface#put-a-backdrop-behind-the-conversation",
  },
  removeColors: {
    label: "Remove colors from the Desktop app",
    url: "https://code.claude.com/docs/en/plugins/mods/interface#remove-mod-colors-from-the-desktop-app",
  },
};
export type Doc = (typeof docs)[keyof typeof docs];

/** Collections of single palettes rather than a family. */
export const collections = ["community", "tinted"];

// Plugin descriptions open with a sentence naming the platforms; the rest describes the palette.
const platformsSentence =
  /^.*? for (?:Claude Code: the desktop and mobile apps, and the terminal \/theme picker|the Claude desktop and mobile apps|Claude Code: the desktop app and the terminal \/theme picker|the Claude desktop app)\.\s*/;
export const paletteNote = (theme: Theme) =>
  theme.description.replace(platformsSentence, "");

export const appearanceWord = (theme: Theme) =>
  theme.mode === "System" ? "light and dark" : theme.mode.toLowerCase();
export const platformsText = (theme: Theme) =>
  theme.terminal
    ? "the Claude desktop app and terminal"
    : "the Claude desktop app";

/** Joins sentences, in order, while the text stays within `max` characters. */
export function fit(sentences: string[], max = 160) {
  let text = "";
  for (const sentence of sentences) {
    const next = text ? text + " " + sentence : sentence;
    if (next.length > max) {
      if (!text) return sentence.slice(0, max - 1).trimEnd() + "…";
      continue;
    }
    text = next;
  }
  return text;
}

/** A page title with the site name, dropping the site name if it would pass 60 characters. */
export const pageTitle = (title: string) =>
  title.length + 16 <= 60 ? title + " | Claude Themes" : title;

/** "Nord theme for Claude Code", shortened for long names and names that say "theme". */
export function themeTitle(name: string) {
  const options = [
    /\btheme\b/i.test(name)
      ? `${name} for Claude Code`
      : `${name} theme for Claude Code`,
    `${name} for Claude Code`,
  ];
  const title = options.find((option) => option.length <= 60);
  return title ? pageTitle(title) : name.slice(0, 59).trimEnd() + "…";
}

// Upstream credits from THIRD_PARTY_NOTICES.md.
const notices = readFileSync(resolve(root, "THIRD_PARTY_NOTICES.md"), "utf8");
export interface Credit {
  name: string;
  url: string;
  license: string;
}
const familyCredits = new Map<string, Credit>();
for (const [, name, id, url, license] of notices.matchAll(
  /^- \*\*(.+?)\*\* \(`themes\/([\w-]+)\/`\): (\S+), (.+)$/gm,
))
  familyCredits.set(id, { name, url: url.replace(/\.git$/, ""), license });
const extensionCredits = new Map<string, Credit>();
for (const [, name, id, url, license] of notices.matchAll(
  /^ {2}- (.+?) \(`([\w.-]+)` [^)]*\): (\S+), (.+)$/gm,
))
  extensionCredits.set(id, {
    name,
    url: url.replace(/\.git$/, ""),
    license,
  });

export const familyCredit = (id: string) => familyCredits.get(id);

/** Where a theme's palette comes from, with its license. */
export function creditOf(theme: Theme): Credit | undefined {
  if (theme.family === "community") {
    const extension = theme.description.match(/ From .+ \(([\w.-]+)\)\.$/);
    return extension ? extensionCredits.get(extension[1]) : undefined;
  }
  return familyCredits.get(theme.family);
}

/** The palette's author, where the description names one ("A dark base24 palette by …"). */
export const authorOf = (theme: Theme) =>
  theme.description.match(/ palette by (.+?)\.$/)?.[1];

// A family's palette under other names: "Tokyo Night" also matches "Tokyo Night Storm" from
// Tinted Theming. Aliases cover families named after an edition of a palette.
const aliases: Record<string, string> = {
  "one-dark-pro": "one dark",
  "synthwave-84": "synthwave",
  cobalt2: "cobalt",
  "dracula-at-night": "dracula",
  "monokai-night": "monokai",
  "one-monokai": "monokai",
};
const nameMatcher = (name: string) =>
  new RegExp(
    "\\b" +
      fold(name)
        .replace(/[^a-z0-9 ]/g, "")
        .trim()
        .split(/\s+/)
        .join("[ -]?") +
      "\\b",
  );

/** Themes of the same palette in other families and collections. */
export function relatedTo(familyId: string) {
  const family = families.find((f) => f.id === familyId);
  if (!family || collections.includes(familyId) || familyId === "vscode")
    return [];
  const matcher = nameMatcher(aliases[familyId] ?? family.name);
  return themes.filter(
    (t) => t.family !== familyId && matcher.test(fold(t.name)),
  );
}

/** Palettes with variants across collections but no family of their own. */
export const palettes = [
  {
    id: "solarized",
    name: "Solarized",
    intro:
      "Solarized is a sixteen-color palette by Ethan Schoonover, designed with fixed lightness relationships so the same accents work on a dark and a light background.",
  },
  {
    id: "monokai",
    name: "Monokai",
    intro:
      "Monokai is a dark palette with a warm charcoal background and bright pink, green, yellow and purple accents, adapted by many editor themes.",
  },
].map((palette) => ({
  ...palette,
  themes: themes
    .filter((t) => nameMatcher(palette.name).test(fold(t.name)))
    .toSorted((a, b) => a.name.localeCompare(b.name, "en")),
}));

/** A family page's heading, which also leads its title. */
export function familyHeading(family: {
  id: string;
  name: string;
  themes: Theme[];
}) {
  if (family.id === "community")
    return "Popular VS Code themes for Claude Code";
  if (family.id === "tinted") return "Base16 and base24 themes for Claude Code";
  if (family.id === "vscode")
    return "VS Code's built-in themes for Claude Code";
  // A one-theme family would share its theme page's title, so it is named as a family.
  return family.themes.length === 1
    ? `${family.name} family for Claude Code`
    : `${family.name} themes for Claude Code`;
}

const byMode = (mode: Theme["mode"]) => themes.filter((t) => t.mode === mode);
export const darkThemes = byMode("Dark");
export const lightThemes = byMode("Light");
const terminalCount = themes.filter((t) => t.terminal).length;
const find = (slug: string) => themes.find((t) => t.slug === slug)!;
/** One theme from each family, in recommended order: a cross-section for mosaics. */
export const sampler = (list: Theme[]) => [
  ...new Map(list.map((t) => [t.family, t])).values(),
];

/** Open Graph cards for pages that aren't about one theme or family. */
export const socialPages: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    tiles?: Theme[];
    preview?: Theme;
    terminal?: boolean;
    image?: string;
  }
> = {
  home: {
    eyebrow: "Open-source theme library",
    title: `${themes.length} Claude Code themes`,
    subtitle: "Catppuccin, Dracula, Tokyo Night, Nord and hundreds more",
    tiles: sampler(themes),
  },
  creators: {
    eyebrow: "Themes by creators",
    title: "Animated Claude Code themes",
    subtitle: "See how each one looks, and get it from the person who made it",
  },
  "terminal-themes": {
    eyebrow: "Claude Code terminal themes",
    title: `${terminalCount} terminal themes for Claude Code`,
    subtitle: "Palettes for /theme, with matching terminal app colors",
    preview: find("nord"),
    terminal: true,
  },
  "desktop-themes": {
    eyebrow: "Claude desktop themes",
    title: `${themes.length} themes for the Claude desktop app`,
    subtitle: "Recolor the Claude desktop app with one command",
    preview: find("catppuccin-mocha"),
  },
  "dark-themes": {
    eyebrow: "Dark mode for Claude Code",
    title: `${darkThemes.length} dark themes for Claude Code`,
    subtitle: "Dark palettes for the Claude desktop app and terminal",
    tiles: sampler(darkThemes),
  },
  "light-themes": {
    eyebrow: "Light mode for Claude Code",
    title: `${lightThemes.length} light themes for Claude Code`,
    subtitle: "Light palettes for the Claude desktop app and terminal",
    tiles: sampler(lightThemes),
  },
  install: {
    eyebrow: "Installation guide",
    title: "How to install a Claude Code theme",
    subtitle:
      "One command, then pick it in /theme or start a new desktop session",
    preview: find("nord"),
    terminal: true,
  },
  guide: {
    eyebrow: "Guide",
    title: "How to change your Claude Code theme",
    subtitle: "Built-in, custom and plugin themes for the terminal and desktop",
    preview: find("tokyo-night"),
    terminal: true,
  },
  best: {
    eyebrow: "Guide",
    title: "Best Claude Code themes",
    subtitle: "Our picks for dark mode, light mode, readability and animation",
    preview: find("catppuccin-mocha"),
  },
  animated: {
    eyebrow: "Guide",
    title: "Animated Claude Code themes",
    subtitle: "How to put a moving scene behind Claude Code in the desktop app",
  },
  "theme-examples": {
    eyebrow: "Official Anthropic plugin",
    title: "The theme-examples plugin for Claude Code",
    subtitle:
      "Twenty animated backdrops behind the chat in the Claude desktop app",
    image: "/website/public/theme-examples/honu-lagoon.svg",
  },
  families: {
    eyebrow: "Theme families",
    title: `${families.length} Claude Code theme families`,
    subtitle: "Every variant of each palette, side by side",
    tiles: sampler(themes),
  },
  contribute: {
    eyebrow: "Contribute",
    title: "Add your Claude Code theme",
    subtitle: "It stays in your repository. We show it with your name.",
    tiles: sampler(themes).slice(6),
  },
  ...Object.fromEntries(
    palettes.map((palette) => [
      "palette-" + palette.id,
      {
        eyebrow: palette.themes.length + " Claude Code themes",
        title: `${palette.name} themes for Claude Code`,
        subtitle: `Every ${palette.name} palette, for the desktop app and terminal`,
        tiles: palette.themes,
      },
    ]),
  ),
};

/** A terminal theme's Claude Code theme file, as the plugin ships it. */
export function themeFileOf(theme: Theme) {
  if (!theme.terminal) return undefined;
  return JSON.parse(
    readFileSync(
      resolve(
        root,
        "themes",
        theme.family,
        theme.slug,
        "themes",
        theme.slug + ".json",
      ),
      "utf8",
    ),
  ) as { name: string; base: string; overrides: Record<string, string> };
}

export interface Question {
  question: string;
  answer: string;
}

/** Questions every theme page answers, from the theme's own data. */
export function themeQuestions(theme: Theme): Question[] {
  return [
    {
      question: `How do I install ${theme.name} in Claude Code?`,
      answer: `Run \`${installCommand(theme.slug)}\` in a terminal. ${
        theme.terminal
          ? `Then run /reload-plugins or start a new Claude Code session, open /theme and select ${theme.name}. In the desktop app, start a new session.`
          : "Then start a new session in the Claude desktop app."
      } The install command needs Claude Code v2.1.292 or later.`,
    },
    {
      question: `Is ${theme.name} a dark or light theme?`,
      answer:
        theme.mode === "System"
          ? `${theme.name} follows your system's light or dark setting.`
          : `${theme.name} is a ${theme.mode.toLowerCase()} theme${
              theme.terminal
                ? `, with a ${theme.colors[0]} background and ${theme.colors[1]} text`
                : ""
            }.`,
    },
    {
      question: `Where does ${theme.name} work?`,
      answer: theme.terminal
        ? `${theme.name} recolors the Claude desktop app and adds a palette to the /theme picker in the Claude Code terminal. Matching color schemes for Alacritty, Ghostty, iTerm2, Kitty, WezTerm and Windows Terminal are included.`
        : `${theme.name} recolors the Claude desktop app. It has no terminal palette.`,
    },
    {
      question: `How do I remove ${theme.name}?`,
      answer: `Run \`claude plugin uninstall ${theme.slug}\`, then start a new session.${
        theme.terminal
          ? " In the terminal, you can also pick another theme in /theme."
          : ""
      }`,
    },
  ];
}
