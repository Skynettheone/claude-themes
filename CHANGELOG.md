# Changelog

## 0.8.0 - 2026-12-23

- Add a gallery of 83 themes by 13 other creators, most of them animated, with credit and
  links. Creators can add their own with one small file and a pull request, which is checked
  automatically.
- Add guides to the best Claude Code themes and to animated themes, and pages of creators'
  themes by mood.
- Launch the website at https://claude-themes.skynettheone.me. It previews every theme on
  desktop and in the terminal with its colors and install command, and has guides to
  changing the Claude Code theme and to Anthropic's theme-examples plugin.
- Describe where each theme works accurately in its plugin description: the Claude desktop
  app and, for themes with a terminal palette, the `/theme` picker. Descriptions no longer
  mention the mobile apps.
- Point each plugin's homepage to its page on the website.

## 0.7.0 - 2026-11-19

- Grow the library to 908 themes in 48 families with 442 popular VS Code themes from Open
  VSX, among them Gitpod, Mayukai, Night Coder, the JetBrains and WebStorm ports, Nebula
  Aura, Ravenwood, One Dark Modern Pro and the Lynx themes. Each works in the desktop app and
  the terminal.
- Pick them carefully: permissive licenses checked on Open VSX and on GitHub, at least 1,000
  downloads, no bulk theme packs, and the same gate as before against duplicates and
  themes that would need more than small changes to be readable. Themes named after Claude
  or Anthropic are left out.
- Give the two largest families their own pages, `docs/tinted.md` and `docs/community.md`,
  so the README stays small enough for every listing to show it.
- List every Open VSX theme's extension, version and license in the notices.

## 0.6.0 - 2026-11-18

- Grow the library to 466 themes in 47 families with 337 base16 and base24 palettes from
  Tinted Theming, among them Kanagawa Dragon, Tokyo Night Moon, Nord Light, Material,
  Nightfox, Atelier, Ashes and Brewer. Each works in the desktop app and the terminal, with
  matching terminal app colors and previews.
- Leave out palettes the library already has, near-identical palettes, and palettes that
  would need more than small changes to be readable, so every theme keeps its own look.
- Show large families as one compact table in the README.

## 0.5.0 - 2026-11-18

- Every theme now works in the Claude Code terminal too: installing a theme adds it to the
  `/theme` picker, mapped from the same VS Code colors with Claude Code's documented color
  tokens and checked for readable contrast.
- Add `terminal-themes`, one plugin with every terminal theme for browsing them all in
  `/theme`.
- Add matching color schemes for Windows Terminal, iTerm2, Ghostty, kitty, Alacritty and
  WezTerm, so the whole terminal matches the theme.
- Show each theme in a terminal preview next to its desktop preview.
- Ship each theme's desktop palette precomputed, so theme plugins are a few kilobytes
  instead of about 80.
- Rename the marketplace to `claude-themes-library`, so it no longer shares a name with
  another theme marketplace. Install commands that use `--marketplace
  Skynettheone/claude-themes` keep working.

## 0.4.1 - 2026-11-17

- Fix 24 themes that failed to load and left the app's own colors, among them Tokyo Night,
  One Dark Pro, Noctis, Poimandres, Palenight, Catppuccin Frappé, Atom One Dark,
  Everforest Dark, Gruvbox Material Dark, Vitesse Black and Plastic.

## 0.4.0 - 2026-11-17

- Grow the library to 129 themes in 46 families with Kanagawa, Poimandres, Sonokai,
  Gruvbox Material, Slack, Cobalt Next, macOS Modern, Aura, Horizon, Moonlight, Vue Theme,
  LaserWave, Monokai Night, Vesper, Dracula At Night, Atom Material, Halcyon, fairyfloss,
  Plastic, Radical and Omni.

## 0.3.0 - 2026-11-17

- Grow the library to 87 themes in 25 families: Catppuccin, Tokyo Night, Dracula,
  One Dark Pro, Atom One, Ayu, Night Owl, Winter is Coming, SynthWave '84, Shades of
  Purple, Cobalt2, Nord, Gruvbox, Rosé Pine, Everforest, Noctis, Vitesse, Palenight,
  One Monokai, Andromeda, Houston, Darcula, Min and VS Code's own themes, alongside GitHub.
- Build every theme from one catalog of pinned VS Code theme sources, with the same
  VS Code layering for all dark themes.
- Brighten muted text only where a theme's own color is too faint for the app to accept.
- Generate the README library, `llms.txt` and notices from the catalog.

## 0.2.2 - 2026-11-17

- Layer dark themes the way VS Code draws them: the sidebar and window chrome use the
  darkest color, the chat sits on the editor color, and only menus and popovers lift.
  GitHub Dark Default now has a `#010409` sidebar and a `#0d1117` chat.

## 0.2.1 - 2026-11-17

- Themes now only set colors: they no longer write to the status line or show a
  toast, such as "no attached desktop or mobile client" in a terminal session.
- Show each theme in a preview of the Claude desktop app, centered in the README.

## 0.2.0 - 2026-11-17

- Organize the library into theme families under `themes/<family>/<theme>/`.
- Complete the GitHub family with ten themes, named as in GitHub's editor themes:
  `github-auto`, `github-dark-default`, `github-dark-dimmed`,
  `github-dark-high-contrast`, `github-dark-colorblind`, `github-dark`,
  `github-light-default`, `github-light-high-contrast`, `github-light-colorblind` and
  `github-light`.
- `github-dark` and `github-light` are now GitHub's classic themes. The current GitHub
  themes are `github-dark-default` and `github-light-default`.
- Show each theme as a preview of the Claude app in its colors, in a browsable README
  with collapsible sections and a FAQ.
- Add build scripts that generate themes, icons and previews.

## 0.1.0 - 2026-11-17

- Start the library as a Claude Code plugin marketplace with its first themes.
