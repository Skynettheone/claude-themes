# Contributing

Claude Themes is a library of themes grouped into families. Each theme is one Claude Code
plugin, made from a VS Code theme's own colors and listed in the marketplace file at
`.claude-plugin/marketplace.json`.

## Request a theme

Open an issue with:

- the theme's name and its VS Code Marketplace or Open VSX link,
- which variants you'd like (for example dark and light),
- the theme's license.

Themes need a license that allows reuse, such as MIT. Themes under GPL, commercial or
missing licenses can't be added. base16 and base24 palettes are welcome too: add them to
[Tinted Theming's schemes](https://github.com/tinted-theming/schemes) and they join the
library on its next update. Variants that only change italics or borders aren't added
separately, since their colors are the same.

## How a theme is made

- Dark themes are layered the way VS Code draws them: the darkest of the theme's sidebar,
  activity bar and editor colors becomes the window chrome, the editor color becomes the
  chat and panels, and the widget color becomes menus and popovers.
- Light themes put the theme's gray sidebar color under white content.
- Text, accent, error, success, warning and git colors come from the theme's own editor,
  link, error, git decoration and terminal colors. Translucent colors are blended over the
  editor color, as VS Code shows them.
- The Claude desktop app refuses to draw a theme whose text is too faint. Where a theme's
  own colors fall short, the smallest change that the app accepts is made, in this order:
  a deeper highlight fill, a menu color closer to the chat, brighter muted text, and only
  then brighter main text. Everything else stays as the theme has it.
- The terminal theme uses the [documented Claude Code color tokens](https://code.claude.com/docs/en/terminal-config)
  and the theme's own colors: accent, text, status, diff, message and subagent colors.
  Each color is checked against the theme's background: text at 4.5:1 or better, accents
  and muted text at 3:1, and text on diff lines and your messages at 4.5:1. The
  colorblind themes start from Claude Code's daltonized presets.
- The terminal app color schemes use the theme's own 16 terminal colors, background,
  foreground, cursor and selection.

### More VS Code themes from Open VSX

The library also takes popular VS Code themes straight from Open VSX. An extension is picked
when it has a permissive license on Open VSX and on its GitHub repository (a copyleft or unclear
license on either side leaves it out), at least 1,000 downloads, and at most 12 color variants,
so real theme families come in and bulk theme packs don't. Each is pinned to a version and
listed with its license in `THIRD_PARTY_NOTICES.md`. Themes named after Claude or Anthropic
are left out, since they would pass as Anthropic's own.

### Palettes from Tinted Theming

base16 and base24 palettes are read by their slot meanings (background, text, comments, red,
orange, yellow, green, cyan, blue, magenta) and go through the same steps. To keep the library
worth browsing, a palette or an Open VSX theme is left out when:

- the library already has that theme from its official source, or another palette with nearly
  the same colors,
- it would need more than small changes to be readable in the desktop app (main text or the
  chat brightened or darkened, or more than three adjustments), or
- its terminal colors don't pass the checks above.

## A theme's files

```
themes/<family>/<theme>/
  .claude-plugin/
    plugin.json        name, version, description, license
    icon.png           512 x 512 swatch of the theme
  hooks/
    hooks.json         { "modules": ["./register.ts"] }
    register.ts        the desktop palette, applied at session.start with $.theme.set
  themes/
    <theme>.json       the terminal theme Claude Code lists in /theme
terminal/<family>/<theme>/
  windows-terminal.json, iterm2.itermcolors, ghostty, kitty.conf, alacritty.toml, wezterm.toml
previews/<family>/
  <theme>-desktop.svg  the theme in the Claude desktop app
  <theme>-terminal.svg the theme in a Claude Code terminal session
packs/terminal-themes/ every terminal theme in one plugin
```

## Try a theme before installing it

```bash
claude --plugin-dir themes/<family>/<theme>
```

Then look at it in a new session in the desktop app, with a long code block and at a
larger text size. In a terminal, set the terminal to the theme's matching color scheme,
open `/theme` and pick the theme.

## Report a problem

Open an issue with the theme's plugin name, whether you use the desktop app, the mobile app
or the terminal (and which terminal app), and a screenshot of what looks wrong.

## Commits

Use one-line [Conventional Commits](https://www.conventionalcommits.org/), such as
`feat(themes): add solarized family` or `fix(noctis): raise muted text contrast`.
