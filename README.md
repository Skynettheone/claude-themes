<h1 align="center">Claude Themes</h1>
<p align="center"><b>Themes for Claude Code, in the desktop app and the terminal.</b><br><!-- count -->908<!-- /count --> color themes, from Catppuccin and Dracula to Tokyo Night and GitHub Dark,<br>and a gallery of animated themes made by other creators.</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/version-0.7.0-blue" alt="Version 0.7.0">
  <img src="https://img.shields.io/badge/themes-908-238636" alt="908 themes">
  <img src="https://img.shields.io/badge/Claude_Code-plugin_marketplace-d97757" alt="Claude Code plugin marketplace">
</p>
<p align="center"><b><a href="https://claude-themes.skynettheone.me">See every theme at claude-themes.skynettheone.me</a></b></p>
<p align="center"><a href="#animated-themes-by-creators">Animated themes</a> · <a href="#browse-the-library">Color themes</a> · <a href="#install-a-theme">Install</a> · <a href="#use-in-the-terminal">Terminal</a> · <a href="#switch-or-remove-a-theme">Switch or remove</a> · <a href="#faq">FAQ</a> · <a href="#add-a-theme">Add yours</a></p>

<p align="center">
  <a href="https://claude-themes.skynettheone.me/creators/perspicaciousguy/koi-pond/"><img src="creators/perspicaciousguy/koi-pond/preview.svg" alt="Koi Pond, an animated Claude Code theme by PerspicaciousGuy: koi swimming between lily pads" width="880"></a><br>
  <sub><a href="https://claude-themes.skynettheone.me/creators/perspicaciousguy/koi-pond/">Koi Pond</a> by <a href="https://github.com/PerspicaciousGuy/ClaudeCodeThemes">PerspicaciousGuy</a>, one of the animated themes in the creators' gallery</sub>
</p>
<p align="center">
  <img src="previews/catppuccin/catppuccin-mocha-desktop.svg" alt="Catppuccin Mocha Claude Code theme in the Claude desktop app" width="880">
</p>
<p align="center">
  <img src="previews/catppuccin/catppuccin-mocha-terminal.svg" alt="Catppuccin Mocha Claude Code theme in the terminal" width="880">
</p>

## Quick start

```bash
claude plugin install github-dark-default --marketplace Skynettheone/claude-themes
```

Swap `github-dark-default` for any theme in the [library](#browse-the-library), then open a
new session. In the desktop app you can also add the `Skynettheone/claude-themes`
marketplace from **+** → **Plugins** next to the prompt box. In a terminal, pick the theme
in `/theme`.

Want every terminal theme at once?

```bash
claude plugin install terminal-themes --marketplace Skynettheone/claude-themes
```

## Animated themes by creators

Other people make themes for Claude Code too, most of them moving scenes behind the chat in
the Claude desktop app. The [creators' gallery](https://claude-themes.skynettheone.me/creators/) shows them with their makers'
names and links. You install each one from its creator, not from this repository.

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/winchxyz/tide-line/"><img src="creators/winchxyz/tide-line/preview.webp" alt="Tide Line, a Claude Code theme by winchxyz"></a><br>
      <b>Tide Line</b> by <a href="https://claude-themes.skynettheone.me/creators/winchxyz/">winchxyz</a>
    </td>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/nocashflow/neon-rooftop/"><img src="creators/nocashflow/neon-rooftop/preview.webp" alt="Neon Rooftop, a Claude Code theme by nocashflow"></a><br>
      <b>Neon Rooftop</b> by <a href="https://claude-themes.skynettheone.me/creators/nocashflow/">nocashflow</a>
    </td>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/ktumsh/cherry-blossoms/"><img src="creators/ktumsh/cherry-blossoms/preview.webp" alt="Cherry Blossoms, a Claude Code theme by Ktumsh"></a><br>
      <b>Cherry Blossoms</b> by <a href="https://claude-themes.skynettheone.me/creators/ktumsh/">Ktumsh</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/elad73/moondragon/"><img src="creators/elad73/moondragon/preview.webp" alt="Moondragon, a Claude Code theme by Elad73"></a><br>
      <b>Moondragon</b> by <a href="https://claude-themes.skynettheone.me/creators/elad73/">Elad73</a>
    </td>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/sileeex/forest-winter/"><img src="creators/sileeex/forest-winter/preview.webp" alt="Forest Winter, a Claude Code theme by sileeex"></a><br>
      <b>Forest Winter</b> by <a href="https://claude-themes.skynettheone.me/creators/sileeex/">sileeex</a>
    </td>
    <td align="center" width="33%">
      <a href="https://claude-themes.skynettheone.me/creators/ishuagrawal/rainy-window/"><img src="creators/ishuagrawal/rainy-window/preview.webp" alt="Rainy Window, a Claude Code theme by ishuagrawal"></a><br>
      <b>Rainy Window</b> by <a href="https://claude-themes.skynettheone.me/creators/ishuagrawal/">ishuagrawal</a>
    </td>
  </tr>
</table>

Each theme's page shows how to get it, its license, and what an automatic check found its
code can access. That isn't a guarantee, so install only from people you trust. New to
these? Read [how animated themes work](https://claude-themes.skynettheone.me/guides/animated-claude-code-themes/).

**Made one?** [Add it](CONTRIBUTING.md#add-your-theme) with one small file and a pull request.

## About

The color library is an open-source collection of **Claude Code themes**:
<!-- count -->908<!-- /count --> color themes in <!-- families-count -->48<!-- /families-count --> families
for the **Claude Code terminal** and the **Claude desktop app**,
including Catppuccin, Tokyo Night,
Dracula, One Dark Pro, GitHub, Kanagawa, Poimandres, Gruvbox, Nord, Rosé Pine, Vesper and
hundreds of base16 and base24 palettes from Tinted Theming and hundreds more popular VS Code
themes from Open VSX. Each theme is a small
**Claude Code plugin** that works in both places:

- **Desktop app:** it recolors the whole app, including the sidebar, chat, menus,
  text, accent and status colors, git badges and **code syntax highlighting**. Dark themes
  are layered the way VS Code draws them, with darker chrome around the chat.
- **Terminal:** it adds the theme to Claude Code's `/theme` picker, coloring the accent,
  diffs, status, borders and messages, and comes with a **matching color scheme** for
  Windows Terminal, iTerm2, Ghostty, kitty, Alacritty and WezTerm.

There are dark, light, high-contrast and colorblind-friendly themes, and every theme in the
library is free under the MIT license. Not sure where to start? See
[our picks](https://claude-themes.skynettheone.me/guides/best-claude-code-themes/).

## Contents

- [Quick start](#quick-start)
- [Animated themes by creators](#animated-themes-by-creators)
- [About](#about)
- [Browse the library](#browse-the-library)
<!-- families:start -->
  - [GitHub](#github)
  - [Catppuccin](#catppuccin)
  - [Tokyo Night](#tokyo-night)
  - [Dracula](#dracula)
  - [One Dark Pro](#one-dark-pro)
  - [Atom One](#atom-one)
  - [Ayu](#ayu)
  - [Night Owl](#night-owl)
  - [Winter is Coming](#winter-is-coming)
  - [SynthWave '84](#synthwave-84)
  - [Shades of Purple](#shades-of-purple)
  - [Cobalt2](#cobalt2)
  - [Nord](#nord)
  - [Gruvbox](#gruvbox)
  - [Rosé Pine](#rosé-pine)
  - [Everforest](#everforest)
  - [Noctis](#noctis)
  - [Vitesse](#vitesse)
  - [Palenight](#palenight)
  - [One Monokai](#one-monokai)
  - [Andromeda](#andromeda)
  - [Houston](#houston)
  - [Darcula](#darcula)
  - [Min](#min)
  - [VS Code](#vs-code)
  - [Kanagawa](#kanagawa)
  - [Poimandres](#poimandres)
  - [Sonokai](#sonokai)
  - [Gruvbox Material](#gruvbox-material)
  - [Slack](#slack)
  - [Cobalt Next](#cobalt-next)
  - [macOS Modern](#macos-modern)
  - [Aura](#aura)
  - [Horizon](#horizon)
  - [Moonlight](#moonlight)
  - [Vue Theme](#vue-theme)
  - [LaserWave](#laserwave)
  - [Monokai Night](#monokai-night)
  - [Vesper](#vesper)
  - [Dracula At Night](#dracula-at-night)
  - [Atom Material](#atom-material)
  - [Halcyon](#halcyon)
  - [fairyfloss](#fairyfloss)
  - [Plastic](#plastic)
  - [Radical](#radical)
  - [Omni](#omni)
  - [Tinted Theming](#tinted-theming)
  - [More VS Code themes](#more-vs-code-themes)
<!-- families:end -->
- [Install a theme](#install-a-theme)
- [Use in the terminal](#use-in-the-terminal)
- [Switch or remove a theme](#switch-or-remove-a-theme)
- [Where themes show](#where-themes-show)
- [FAQ](#faq)
- [Add a theme](#add-a-theme)
- [License](#license)

## Browse the library

<!-- library:start -->
**908 themes in 48 families**: 665 dark, 242 light and 1 that follows your system, with 907 terminal themes and matching colors for six terminal apps. 129 come from official VS Code theme packages, 337 from Tinted Theming and 442 from popular VS Code themes on Open VSX.

Themes are grouped into families. Open a family's theme to see it in the app and copy its install command.

| Family | Themes | Dark | Light | Follows system |
| --- | :---: | :---: | :---: | :---: |
| [GitHub](#github) | 10 | 5 | 4 | 1 |
| [Catppuccin](#catppuccin) | 4 | 3 | 1 | 0 |
| [Tokyo Night](#tokyo-night) | 3 | 2 | 1 | 0 |
| [Dracula](#dracula) | 2 | 2 | 0 | 0 |
| [One Dark Pro](#one-dark-pro) | 5 | 5 | 0 | 0 |
| [Atom One](#atom-one) | 2 | 1 | 1 | 0 |
| [Ayu](#ayu) | 3 | 2 | 1 | 0 |
| [Night Owl](#night-owl) | 2 | 1 | 1 | 0 |
| [Winter is Coming](#winter-is-coming) | 3 | 2 | 1 | 0 |
| [SynthWave '84](#synthwave-84) | 1 | 1 | 0 | 0 |
| [Shades of Purple](#shades-of-purple) | 2 | 2 | 0 | 0 |
| [Cobalt2](#cobalt2) | 1 | 1 | 0 | 0 |
| [Nord](#nord) | 1 | 1 | 0 | 0 |
| [Gruvbox](#gruvbox) | 6 | 3 | 3 | 0 |
| [Rosé Pine](#rosé-pine) | 3 | 2 | 1 | 0 |
| [Everforest](#everforest) | 2 | 1 | 1 | 0 |
| [Noctis](#noctis) | 11 | 8 | 3 | 0 |
| [Vitesse](#vitesse) | 5 | 3 | 2 | 0 |
| [Palenight](#palenight) | 2 | 2 | 0 | 0 |
| [One Monokai](#one-monokai) | 1 | 1 | 0 | 0 |
| [Andromeda](#andromeda) | 1 | 1 | 0 | 0 |
| [Houston](#houston) | 1 | 1 | 0 | 0 |
| [Darcula](#darcula) | 1 | 1 | 0 | 0 |
| [Min](#min) | 2 | 1 | 1 | 0 |
| [VS Code](#vs-code) | 13 | 8 | 5 | 0 |
| [Kanagawa](#kanagawa) | 1 | 1 | 0 | 0 |
| [Poimandres](#poimandres) | 2 | 2 | 0 | 0 |
| [Sonokai](#sonokai) | 6 | 6 | 0 | 0 |
| [Gruvbox Material](#gruvbox-material) | 2 | 1 | 1 | 0 |
| [Slack](#slack) | 6 | 2 | 4 | 0 |
| [Cobalt Next](#cobalt-next) | 3 | 3 | 0 | 0 |
| [macOS Modern](#macos-modern) | 3 | 2 | 1 | 0 |
| [Aura](#aura) | 2 | 2 | 0 | 0 |
| [Horizon](#horizon) | 2 | 1 | 1 | 0 |
| [Moonlight](#moonlight) | 2 | 2 | 0 | 0 |
| [Vue Theme](#vue-theme) | 2 | 2 | 0 | 0 |
| [LaserWave](#laserwave) | 2 | 2 | 0 | 0 |
| [Monokai Night](#monokai-night) | 1 | 1 | 0 | 0 |
| [Vesper](#vesper) | 1 | 1 | 0 | 0 |
| [Dracula At Night](#dracula-at-night) | 1 | 1 | 0 | 0 |
| [Atom Material](#atom-material) | 1 | 1 | 0 | 0 |
| [Halcyon](#halcyon) | 1 | 1 | 0 | 0 |
| [fairyfloss](#fairyfloss) | 1 | 1 | 0 | 0 |
| [Plastic](#plastic) | 1 | 1 | 0 | 0 |
| [Radical](#radical) | 1 | 1 | 0 | 0 |
| [Omni](#omni) | 1 | 1 | 0 | 0 |
| [Tinted Theming](#tinted-theming) | 337 | 240 | 97 | 0 |
| [More VS Code themes](#more-vs-code-themes) | 442 | 330 | 112 | 0 |
| **Total** | **908** | **665** | **242** | **1** |

### GitHub

The full GitHub color family, as in GitHub's own editor themes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| GitHub Auto | `github-auto` | Light and dark, follows your system |
| GitHub Dark Default | `github-dark-default` | Dark |
| GitHub Dark Dimmed | `github-dark-dimmed` | Dark |
| GitHub Dark High Contrast | `github-dark-high-contrast` | Dark, high contrast |
| GitHub Dark Colorblind | `github-dark-colorblind` | Dark, colorblind-friendly |
| GitHub Dark | `github-dark` | Dark |
| GitHub Light Default | `github-light-default` | Light |
| GitHub Light High Contrast | `github-light-high-contrast` | Light, high contrast |
| GitHub Light Colorblind | `github-light-colorblind` | Light, colorblind-friendly |
| GitHub Light | `github-light` | Light |

<details>
<summary><b>GitHub Auto</b> · <code>github-auto</code> · light and dark, follows your system</summary>

<br>

GitHub Light Default by day and GitHub Dark Default by night, following your system's light or dark setting.

<p align="center">
  <img src="previews/github/github-auto-desktop.svg" alt="GitHub Auto Claude Code theme in the Claude desktop app" width="880">
</p>

Works in the Claude desktop app.

```bash
claude plugin install github-auto --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Default</b> · <code>github-dark-default</code> · dark</summary>

<br>

GitHub's current dark theme: near-black canvas, crisp white text and bright blue accents.

<p align="center">
  <img src="previews/github/github-dark-default-desktop.svg" alt="GitHub Dark Default Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-dark-default-terminal.svg" alt="GitHub Dark Default Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-dark-default/windows-terminal.json) · [iTerm2](terminal/github/github-dark-default/iterm2.itermcolors) · [Ghostty](terminal/github/github-dark-default/ghostty) · [kitty](terminal/github/github-dark-default/kitty.conf) · [Alacritty](terminal/github/github-dark-default/alacritty.toml) · [WezTerm](terminal/github/github-dark-default/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-dark-default --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Dimmed</b> · <code>github-dark-dimmed</code> · dark</summary>

<br>

A slate-gray dark theme with lower contrast, easier on the eyes for long sessions.

<p align="center">
  <img src="previews/github/github-dark-dimmed-desktop.svg" alt="GitHub Dark Dimmed Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-dark-dimmed-terminal.svg" alt="GitHub Dark Dimmed Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-dark-dimmed/windows-terminal.json) · [iTerm2](terminal/github/github-dark-dimmed/iterm2.itermcolors) · [Ghostty](terminal/github/github-dark-dimmed/ghostty) · [kitty](terminal/github/github-dark-dimmed/kitty.conf) · [Alacritty](terminal/github/github-dark-dimmed/alacritty.toml) · [WezTerm](terminal/github/github-dark-dimmed/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-dark-dimmed --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark High Contrast</b> · <code>github-dark-high-contrast</code> · dark, high contrast</summary>

<br>

The strongest dark contrast in the family, with stronger borders and focus rings.

<p align="center">
  <img src="previews/github/github-dark-high-contrast-desktop.svg" alt="GitHub Dark High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-dark-high-contrast-terminal.svg" alt="GitHub Dark High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-dark-high-contrast/windows-terminal.json) · [iTerm2](terminal/github/github-dark-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/github/github-dark-high-contrast/ghostty) · [kitty](terminal/github/github-dark-high-contrast/kitty.conf) · [Alacritty](terminal/github/github-dark-high-contrast/alacritty.toml) · [WezTerm](terminal/github/github-dark-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-dark-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Colorblind</b> · <code>github-dark-colorblind</code> · dark, colorblind-friendly</summary>

<br>

Made for red-green color blindness: blue marks what's added and orange marks what's removed.

<p align="center">
  <img src="previews/github/github-dark-colorblind-desktop.svg" alt="GitHub Dark Colorblind Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-dark-colorblind-terminal.svg" alt="GitHub Dark Colorblind Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-dark-colorblind/windows-terminal.json) · [iTerm2](terminal/github/github-dark-colorblind/iterm2.itermcolors) · [Ghostty](terminal/github/github-dark-colorblind/ghostty) · [kitty](terminal/github/github-dark-colorblind/kitty.conf) · [Alacritty](terminal/github/github-dark-colorblind/alacritty.toml) · [WezTerm](terminal/github/github-dark-colorblind/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-dark-colorblind --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark</b> · <code>github-dark</code> · dark</summary>

<br>

GitHub's classic dark theme, with its warmer charcoal gray.

<p align="center">
  <img src="previews/github/github-dark-desktop.svg" alt="GitHub Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-dark-terminal.svg" alt="GitHub Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-dark/windows-terminal.json) · [iTerm2](terminal/github/github-dark/iterm2.itermcolors) · [Ghostty](terminal/github/github-dark/ghostty) · [kitty](terminal/github/github-dark/kitty.conf) · [Alacritty](terminal/github/github-dark/alacritty.toml) · [WezTerm](terminal/github/github-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light Default</b> · <code>github-light-default</code> · light</summary>

<br>

GitHub's current light theme: white cards on a soft gray page, with blue accents.

<p align="center">
  <img src="previews/github/github-light-default-desktop.svg" alt="GitHub Light Default Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-light-default-terminal.svg" alt="GitHub Light Default Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-light-default/windows-terminal.json) · [iTerm2](terminal/github/github-light-default/iterm2.itermcolors) · [Ghostty](terminal/github/github-light-default/ghostty) · [kitty](terminal/github/github-light-default/kitty.conf) · [Alacritty](terminal/github/github-light-default/alacritty.toml) · [WezTerm](terminal/github/github-light-default/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-light-default --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light High Contrast</b> · <code>github-light-high-contrast</code> · light, high contrast</summary>

<br>

The strongest light contrast in the family, with near-black text and stronger borders.

<p align="center">
  <img src="previews/github/github-light-high-contrast-desktop.svg" alt="GitHub Light High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-light-high-contrast-terminal.svg" alt="GitHub Light High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-light-high-contrast/windows-terminal.json) · [iTerm2](terminal/github/github-light-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/github/github-light-high-contrast/ghostty) · [kitty](terminal/github/github-light-high-contrast/kitty.conf) · [Alacritty](terminal/github/github-light-high-contrast/alacritty.toml) · [WezTerm](terminal/github/github-light-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-light-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light Colorblind</b> · <code>github-light-colorblind</code> · light, colorblind-friendly</summary>

<br>

Made for red-green color blindness: blue marks what's added and orange marks what's removed.

<p align="center">
  <img src="previews/github/github-light-colorblind-desktop.svg" alt="GitHub Light Colorblind Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-light-colorblind-terminal.svg" alt="GitHub Light Colorblind Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-light-colorblind/windows-terminal.json) · [iTerm2](terminal/github/github-light-colorblind/iterm2.itermcolors) · [Ghostty](terminal/github/github-light-colorblind/ghostty) · [kitty](terminal/github/github-light-colorblind/kitty.conf) · [Alacritty](terminal/github/github-light-colorblind/alacritty.toml) · [WezTerm](terminal/github/github-light-colorblind/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-light-colorblind --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light</b> · <code>github-light</code> · light</summary>

<br>

GitHub's classic light theme.

<p align="center">
  <img src="previews/github/github-light-desktop.svg" alt="GitHub Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/github/github-light-terminal.svg" alt="GitHub Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/github/github-light/windows-terminal.json) · [iTerm2](terminal/github/github-light/iterm2.itermcolors) · [Ghostty](terminal/github/github-light/ghostty) · [kitty](terminal/github/github-light/kitty.conf) · [Alacritty](terminal/github/github-light/alacritty.toml) · [WezTerm](terminal/github/github-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install github-light --marketplace Skynettheone/claude-themes
```

</details>

### Catppuccin

Soothing pastel themes in four flavors, from the light Latte to the deep Mocha.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Catppuccin Mocha | `catppuccin-mocha` | Dark |
| Catppuccin Macchiato | `catppuccin-macchiato` | Dark |
| Catppuccin Frappé | `catppuccin-frappe` | Dark |
| Catppuccin Latte | `catppuccin-latte` | Light |

<details>
<summary><b>Catppuccin Mocha</b> · <code>catppuccin-mocha</code> · dark</summary>

<br>

The darkest flavor: warm pastels on a deep blue-black base.

<p align="center">
  <img src="previews/catppuccin/catppuccin-mocha-desktop.svg" alt="Catppuccin Mocha Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/catppuccin/catppuccin-mocha-terminal.svg" alt="Catppuccin Mocha Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/catppuccin/catppuccin-mocha/windows-terminal.json) · [iTerm2](terminal/catppuccin/catppuccin-mocha/iterm2.itermcolors) · [Ghostty](terminal/catppuccin/catppuccin-mocha/ghostty) · [kitty](terminal/catppuccin/catppuccin-mocha/kitty.conf) · [Alacritty](terminal/catppuccin/catppuccin-mocha/alacritty.toml) · [WezTerm](terminal/catppuccin/catppuccin-mocha/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install catppuccin-mocha --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Catppuccin Macchiato</b> · <code>catppuccin-macchiato</code> · dark</summary>

<br>

A medium dark flavor with gentle contrast.

<p align="center">
  <img src="previews/catppuccin/catppuccin-macchiato-desktop.svg" alt="Catppuccin Macchiato Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/catppuccin/catppuccin-macchiato-terminal.svg" alt="Catppuccin Macchiato Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/catppuccin/catppuccin-macchiato/windows-terminal.json) · [iTerm2](terminal/catppuccin/catppuccin-macchiato/iterm2.itermcolors) · [Ghostty](terminal/catppuccin/catppuccin-macchiato/ghostty) · [kitty](terminal/catppuccin/catppuccin-macchiato/kitty.conf) · [Alacritty](terminal/catppuccin/catppuccin-macchiato/alacritty.toml) · [WezTerm](terminal/catppuccin/catppuccin-macchiato/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install catppuccin-macchiato --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Catppuccin Frappé</b> · <code>catppuccin-frappe</code> · dark</summary>

<br>

The softest dark flavor, muted and cool.

<p align="center">
  <img src="previews/catppuccin/catppuccin-frappe-desktop.svg" alt="Catppuccin Frappé Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/catppuccin/catppuccin-frappe-terminal.svg" alt="Catppuccin Frappé Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/catppuccin/catppuccin-frappe/windows-terminal.json) · [iTerm2](terminal/catppuccin/catppuccin-frappe/iterm2.itermcolors) · [Ghostty](terminal/catppuccin/catppuccin-frappe/ghostty) · [kitty](terminal/catppuccin/catppuccin-frappe/kitty.conf) · [Alacritty](terminal/catppuccin/catppuccin-frappe/alacritty.toml) · [WezTerm](terminal/catppuccin/catppuccin-frappe/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install catppuccin-frappe --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Catppuccin Latte</b> · <code>catppuccin-latte</code> · light</summary>

<br>

The light flavor: pastel accents on a creamy base.

<p align="center">
  <img src="previews/catppuccin/catppuccin-latte-desktop.svg" alt="Catppuccin Latte Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/catppuccin/catppuccin-latte-terminal.svg" alt="Catppuccin Latte Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/catppuccin/catppuccin-latte/windows-terminal.json) · [iTerm2](terminal/catppuccin/catppuccin-latte/iterm2.itermcolors) · [Ghostty](terminal/catppuccin/catppuccin-latte/ghostty) · [kitty](terminal/catppuccin/catppuccin-latte/kitty.conf) · [Alacritty](terminal/catppuccin/catppuccin-latte/alacritty.toml) · [WezTerm](terminal/catppuccin/catppuccin-latte/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install catppuccin-latte --marketplace Skynettheone/claude-themes
```

</details>

### Tokyo Night

Clean dark themes inspired by the lights of downtown Tokyo at night.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Tokyo Night | `tokyo-night` | Dark |
| Tokyo Night Storm | `tokyo-night-storm` | Dark |
| Tokyo Night Light | `tokyo-night-light` | Light |

<details>
<summary><b>Tokyo Night</b> · <code>tokyo-night</code> · dark</summary>

<br>

Deep navy with soft neon blues and purples.

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-desktop.svg" alt="Tokyo Night Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-terminal.svg" alt="Tokyo Night Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/tokyo-night/tokyo-night/windows-terminal.json) · [iTerm2](terminal/tokyo-night/tokyo-night/iterm2.itermcolors) · [Ghostty](terminal/tokyo-night/tokyo-night/ghostty) · [kitty](terminal/tokyo-night/tokyo-night/kitty.conf) · [Alacritty](terminal/tokyo-night/tokyo-night/alacritty.toml) · [WezTerm](terminal/tokyo-night/tokyo-night/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install tokyo-night --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Tokyo Night Storm</b> · <code>tokyo-night-storm</code> · dark</summary>

<br>

A lighter, stormy slate take on Tokyo Night.

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-storm-desktop.svg" alt="Tokyo Night Storm Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-storm-terminal.svg" alt="Tokyo Night Storm Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/tokyo-night/tokyo-night-storm/windows-terminal.json) · [iTerm2](terminal/tokyo-night/tokyo-night-storm/iterm2.itermcolors) · [Ghostty](terminal/tokyo-night/tokyo-night-storm/ghostty) · [kitty](terminal/tokyo-night/tokyo-night-storm/kitty.conf) · [Alacritty](terminal/tokyo-night/tokyo-night-storm/alacritty.toml) · [WezTerm](terminal/tokyo-night/tokyo-night-storm/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install tokyo-night-storm --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Tokyo Night Light</b> · <code>tokyo-night-light</code> · light</summary>

<br>

The daylight version, with cool gray paper and inky blues.

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-light-desktop.svg" alt="Tokyo Night Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/tokyo-night/tokyo-night-light-terminal.svg" alt="Tokyo Night Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/tokyo-night/tokyo-night-light/windows-terminal.json) · [iTerm2](terminal/tokyo-night/tokyo-night-light/iterm2.itermcolors) · [Ghostty](terminal/tokyo-night/tokyo-night-light/ghostty) · [kitty](terminal/tokyo-night/tokyo-night-light/kitty.conf) · [Alacritty](terminal/tokyo-night/tokyo-night-light/alacritty.toml) · [WezTerm](terminal/tokyo-night/tokyo-night-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install tokyo-night-light --marketplace Skynettheone/claude-themes
```

</details>

### Dracula

The classic dark theme with vivid pink, purple and green accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Dracula | `dracula` | Dark |
| Dracula Soft | `dracula-soft` | Dark |

<details>
<summary><b>Dracula</b> · <code>dracula</code> · dark</summary>

<br>

The original: purple-gray base with bright, saturated accents.

<p align="center">
  <img src="previews/dracula/dracula-desktop.svg" alt="Dracula Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/dracula/dracula-terminal.svg" alt="Dracula Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/dracula/dracula/windows-terminal.json) · [iTerm2](terminal/dracula/dracula/iterm2.itermcolors) · [Ghostty](terminal/dracula/dracula/ghostty) · [kitty](terminal/dracula/dracula/kitty.conf) · [Alacritty](terminal/dracula/dracula/alacritty.toml) · [WezTerm](terminal/dracula/dracula/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install dracula --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Dracula Soft</b> · <code>dracula-soft</code> · dark</summary>

<br>

Dracula with gentler, less saturated accents.

<p align="center">
  <img src="previews/dracula/dracula-soft-desktop.svg" alt="Dracula Soft Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/dracula/dracula-soft-terminal.svg" alt="Dracula Soft Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/dracula/dracula-soft/windows-terminal.json) · [iTerm2](terminal/dracula/dracula-soft/iterm2.itermcolors) · [Ghostty](terminal/dracula/dracula-soft/ghostty) · [kitty](terminal/dracula/dracula-soft/kitty.conf) · [Alacritty](terminal/dracula/dracula-soft/alacritty.toml) · [WezTerm](terminal/dracula/dracula-soft/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install dracula-soft --marketplace Skynettheone/claude-themes
```

</details>

### One Dark Pro

Atom's iconic One Dark theme, refined for VS Code and one of the most installed themes of all.

| Theme | Plugin | Mode |
| --- | --- | --- |
| One Dark Pro | `one-dark-pro` | Dark |
| One Dark Pro Flat | `one-dark-pro-flat` | Dark |
| One Dark Pro Darker | `one-dark-pro-darker` | Dark |
| One Dark Pro Mix | `one-dark-pro-mix` | Dark |
| One Dark Pro Night Flat | `one-dark-pro-night-flat` | Dark |

<details>
<summary><b>One Dark Pro</b> · <code>one-dark-pro</code> · dark</summary>

<br>

The original One Dark Pro.

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-desktop.svg" alt="One Dark Pro Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-terminal.svg" alt="One Dark Pro Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-dark-pro/one-dark-pro/windows-terminal.json) · [iTerm2](terminal/one-dark-pro/one-dark-pro/iterm2.itermcolors) · [Ghostty](terminal/one-dark-pro/one-dark-pro/ghostty) · [kitty](terminal/one-dark-pro/one-dark-pro/kitty.conf) · [Alacritty](terminal/one-dark-pro/one-dark-pro/alacritty.toml) · [WezTerm](terminal/one-dark-pro/one-dark-pro/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-dark-pro --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>One Dark Pro Flat</b> · <code>one-dark-pro-flat</code> · dark</summary>

<br>

One Dark Pro with a flat, single-tone layout.

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-flat-desktop.svg" alt="One Dark Pro Flat Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-flat-terminal.svg" alt="One Dark Pro Flat Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-dark-pro/one-dark-pro-flat/windows-terminal.json) · [iTerm2](terminal/one-dark-pro/one-dark-pro-flat/iterm2.itermcolors) · [Ghostty](terminal/one-dark-pro/one-dark-pro-flat/ghostty) · [kitty](terminal/one-dark-pro/one-dark-pro-flat/kitty.conf) · [Alacritty](terminal/one-dark-pro/one-dark-pro-flat/alacritty.toml) · [WezTerm](terminal/one-dark-pro/one-dark-pro-flat/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-dark-pro-flat --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>One Dark Pro Darker</b> · <code>one-dark-pro-darker</code> · dark</summary>

<br>

A deeper, darker One Dark Pro.

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-darker-desktop.svg" alt="One Dark Pro Darker Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-darker-terminal.svg" alt="One Dark Pro Darker Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-dark-pro/one-dark-pro-darker/windows-terminal.json) · [iTerm2](terminal/one-dark-pro/one-dark-pro-darker/iterm2.itermcolors) · [Ghostty](terminal/one-dark-pro/one-dark-pro-darker/ghostty) · [kitty](terminal/one-dark-pro/one-dark-pro-darker/kitty.conf) · [Alacritty](terminal/one-dark-pro/one-dark-pro-darker/alacritty.toml) · [WezTerm](terminal/one-dark-pro/one-dark-pro-darker/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-dark-pro-darker --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>One Dark Pro Mix</b> · <code>one-dark-pro-mix</code> · dark</summary>

<br>

One Dark Pro with darker chrome around a classic editor.

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-mix-desktop.svg" alt="One Dark Pro Mix Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-mix-terminal.svg" alt="One Dark Pro Mix Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-dark-pro/one-dark-pro-mix/windows-terminal.json) · [iTerm2](terminal/one-dark-pro/one-dark-pro-mix/iterm2.itermcolors) · [Ghostty](terminal/one-dark-pro/one-dark-pro-mix/ghostty) · [kitty](terminal/one-dark-pro/one-dark-pro-mix/kitty.conf) · [Alacritty](terminal/one-dark-pro/one-dark-pro-mix/alacritty.toml) · [WezTerm](terminal/one-dark-pro/one-dark-pro-mix/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-dark-pro-mix --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>One Dark Pro Night Flat</b> · <code>one-dark-pro-night-flat</code> · dark</summary>

<br>

The darkest, flattest One Dark Pro.

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-night-flat-desktop.svg" alt="One Dark Pro Night Flat Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-dark-pro/one-dark-pro-night-flat-terminal.svg" alt="One Dark Pro Night Flat Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-dark-pro/one-dark-pro-night-flat/windows-terminal.json) · [iTerm2](terminal/one-dark-pro/one-dark-pro-night-flat/iterm2.itermcolors) · [Ghostty](terminal/one-dark-pro/one-dark-pro-night-flat/ghostty) · [kitty](terminal/one-dark-pro/one-dark-pro-night-flat/kitty.conf) · [Alacritty](terminal/one-dark-pro/one-dark-pro-night-flat/alacritty.toml) · [WezTerm](terminal/one-dark-pro/one-dark-pro-night-flat/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-dark-pro-night-flat --marketplace Skynettheone/claude-themes
```

</details>

### Atom One

Faithful ports of the Atom editor's One Dark and One Light themes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Atom One Dark | `atom-one-dark` | Dark |
| Atom One Light | `atom-one-light` | Light |

<details>
<summary><b>Atom One Dark</b> · <code>atom-one-dark</code> · dark</summary>

<br>

Atom's One Dark, exactly as it was.

<p align="center">
  <img src="previews/atom-one/atom-one-dark-desktop.svg" alt="Atom One Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/atom-one/atom-one-dark-terminal.svg" alt="Atom One Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/atom-one/atom-one-dark/windows-terminal.json) · [iTerm2](terminal/atom-one/atom-one-dark/iterm2.itermcolors) · [Ghostty](terminal/atom-one/atom-one-dark/ghostty) · [kitty](terminal/atom-one/atom-one-dark/kitty.conf) · [Alacritty](terminal/atom-one/atom-one-dark/alacritty.toml) · [WezTerm](terminal/atom-one/atom-one-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install atom-one-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Atom One Light</b> · <code>atom-one-light</code> · light</summary>

<br>

Atom's One Light, exactly as it was.

<p align="center">
  <img src="previews/atom-one/atom-one-light-desktop.svg" alt="Atom One Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/atom-one/atom-one-light-terminal.svg" alt="Atom One Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/atom-one/atom-one-light/windows-terminal.json) · [iTerm2](terminal/atom-one/atom-one-light/iterm2.itermcolors) · [Ghostty](terminal/atom-one/atom-one-light/ghostty) · [kitty](terminal/atom-one/atom-one-light/kitty.conf) · [Alacritty](terminal/atom-one/atom-one-light/alacritty.toml) · [WezTerm](terminal/atom-one/atom-one-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install atom-one-light --marketplace Skynettheone/claude-themes
```

</details>

### Ayu

Simple, bright and elegant themes in three moods.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Ayu Dark | `ayu-dark` | Dark |
| Ayu Mirage | `ayu-mirage` | Dark |
| Ayu Light | `ayu-light` | Light |

<details>
<summary><b>Ayu Dark</b> · <code>ayu-dark</code> · dark</summary>

<br>

Near-black with warm orange and yellow accents.

<p align="center">
  <img src="previews/ayu/ayu-dark-desktop.svg" alt="Ayu Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/ayu/ayu-dark-terminal.svg" alt="Ayu Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/ayu/ayu-dark/windows-terminal.json) · [iTerm2](terminal/ayu/ayu-dark/iterm2.itermcolors) · [Ghostty](terminal/ayu/ayu-dark/ghostty) · [kitty](terminal/ayu/ayu-dark/kitty.conf) · [Alacritty](terminal/ayu/ayu-dark/alacritty.toml) · [WezTerm](terminal/ayu/ayu-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install ayu-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Ayu Mirage</b> · <code>ayu-mirage</code> · dark</summary>

<br>

A softer, blue-gray dark Ayu.

<p align="center">
  <img src="previews/ayu/ayu-mirage-desktop.svg" alt="Ayu Mirage Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/ayu/ayu-mirage-terminal.svg" alt="Ayu Mirage Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/ayu/ayu-mirage/windows-terminal.json) · [iTerm2](terminal/ayu/ayu-mirage/iterm2.itermcolors) · [Ghostty](terminal/ayu/ayu-mirage/ghostty) · [kitty](terminal/ayu/ayu-mirage/kitty.conf) · [Alacritty](terminal/ayu/ayu-mirage/alacritty.toml) · [WezTerm](terminal/ayu/ayu-mirage/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install ayu-mirage --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Ayu Light</b> · <code>ayu-light</code> · light</summary>

<br>

Bright white with warm orange accents.

<p align="center">
  <img src="previews/ayu/ayu-light-desktop.svg" alt="Ayu Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/ayu/ayu-light-terminal.svg" alt="Ayu Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/ayu/ayu-light/windows-terminal.json) · [iTerm2](terminal/ayu/ayu-light/iterm2.itermcolors) · [Ghostty](terminal/ayu/ayu-light/ghostty) · [kitty](terminal/ayu/ayu-light/kitty.conf) · [Alacritty](terminal/ayu/ayu-light/alacritty.toml) · [WezTerm](terminal/ayu/ayu-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install ayu-light --marketplace Skynettheone/claude-themes
```

</details>

### Night Owl

Made for night owls, with colors tuned for late-night coding and accessibility.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Night Owl | `night-owl` | Dark |
| Night Owl Light | `night-owl-light` | Light |

<details>
<summary><b>Night Owl</b> · <code>night-owl</code> · dark</summary>

<br>

Deep ocean blue with bright, readable accents.

<p align="center">
  <img src="previews/night-owl/night-owl-desktop.svg" alt="Night Owl Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/night-owl/night-owl-terminal.svg" alt="Night Owl Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/night-owl/night-owl/windows-terminal.json) · [iTerm2](terminal/night-owl/night-owl/iterm2.itermcolors) · [Ghostty](terminal/night-owl/night-owl/ghostty) · [kitty](terminal/night-owl/night-owl/kitty.conf) · [Alacritty](terminal/night-owl/night-owl/alacritty.toml) · [WezTerm](terminal/night-owl/night-owl/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install night-owl --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Night Owl Light</b> · <code>night-owl-light</code> · light</summary>

<br>

Light Owl: the daytime version.

<p align="center">
  <img src="previews/night-owl/night-owl-light-desktop.svg" alt="Night Owl Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/night-owl/night-owl-light-terminal.svg" alt="Night Owl Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/night-owl/night-owl-light/windows-terminal.json) · [iTerm2](terminal/night-owl/night-owl-light/iterm2.itermcolors) · [Ghostty](terminal/night-owl/night-owl-light/ghostty) · [kitty](terminal/night-owl/night-owl-light/kitty.conf) · [Alacritty](terminal/night-owl/night-owl-light/alacritty.toml) · [WezTerm](terminal/night-owl/night-owl-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install night-owl-light --marketplace Skynettheone/claude-themes
```

</details>

### Winter is Coming

Cool, wintry blues in dark and light.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Winter is Coming Dark Blue | `winter-is-coming-dark-blue` | Dark |
| Winter is Coming Dark Black | `winter-is-coming-dark-black` | Dark |
| Winter is Coming Light | `winter-is-coming-light` | Light |

<details>
<summary><b>Winter is Coming Dark Blue</b> · <code>winter-is-coming-dark-blue</code> · dark</summary>

<br>

Midnight blue with icy accents.

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-dark-blue-desktop.svg" alt="Winter is Coming Dark Blue Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-dark-blue-terminal.svg" alt="Winter is Coming Dark Blue Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/winter-is-coming/winter-is-coming-dark-blue/windows-terminal.json) · [iTerm2](terminal/winter-is-coming/winter-is-coming-dark-blue/iterm2.itermcolors) · [Ghostty](terminal/winter-is-coming/winter-is-coming-dark-blue/ghostty) · [kitty](terminal/winter-is-coming/winter-is-coming-dark-blue/kitty.conf) · [Alacritty](terminal/winter-is-coming/winter-is-coming-dark-blue/alacritty.toml) · [WezTerm](terminal/winter-is-coming/winter-is-coming-dark-blue/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install winter-is-coming-dark-blue --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Winter is Coming Dark Black</b> · <code>winter-is-coming-dark-black</code> · dark</summary>

<br>

Pure dark with icy accents.

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-dark-black-desktop.svg" alt="Winter is Coming Dark Black Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-dark-black-terminal.svg" alt="Winter is Coming Dark Black Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/winter-is-coming/winter-is-coming-dark-black/windows-terminal.json) · [iTerm2](terminal/winter-is-coming/winter-is-coming-dark-black/iterm2.itermcolors) · [Ghostty](terminal/winter-is-coming/winter-is-coming-dark-black/ghostty) · [kitty](terminal/winter-is-coming/winter-is-coming-dark-black/kitty.conf) · [Alacritty](terminal/winter-is-coming/winter-is-coming-dark-black/alacritty.toml) · [WezTerm](terminal/winter-is-coming/winter-is-coming-dark-black/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install winter-is-coming-dark-black --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Winter is Coming Light</b> · <code>winter-is-coming-light</code> · light</summary>

<br>

A crisp, snowy light theme.

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-light-desktop.svg" alt="Winter is Coming Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/winter-is-coming/winter-is-coming-light-terminal.svg" alt="Winter is Coming Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/winter-is-coming/winter-is-coming-light/windows-terminal.json) · [iTerm2](terminal/winter-is-coming/winter-is-coming-light/iterm2.itermcolors) · [Ghostty](terminal/winter-is-coming/winter-is-coming-light/ghostty) · [kitty](terminal/winter-is-coming/winter-is-coming-light/kitty.conf) · [Alacritty](terminal/winter-is-coming/winter-is-coming-light/alacritty.toml) · [WezTerm](terminal/winter-is-coming/winter-is-coming-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install winter-is-coming-light --marketplace Skynettheone/claude-themes
```

</details>

### SynthWave '84

Retro neon straight out of the eighties.

| Theme | Plugin | Mode |
| --- | --- | --- |
| SynthWave '84 | `synthwave-84` | Dark |

<details>
<summary><b>SynthWave '84</b> · <code>synthwave-84</code> · dark</summary>

<br>

Deep purple with hot pink and cyan neon.

<p align="center">
  <img src="previews/synthwave-84/synthwave-84-desktop.svg" alt="SynthWave '84 Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/synthwave-84/synthwave-84-terminal.svg" alt="SynthWave '84 Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/synthwave-84/synthwave-84/windows-terminal.json) · [iTerm2](terminal/synthwave-84/synthwave-84/iterm2.itermcolors) · [Ghostty](terminal/synthwave-84/synthwave-84/ghostty) · [kitty](terminal/synthwave-84/synthwave-84/kitty.conf) · [Alacritty](terminal/synthwave-84/synthwave-84/alacritty.toml) · [WezTerm](terminal/synthwave-84/synthwave-84/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install synthwave-84 --marketplace Skynettheone/claude-themes
```

</details>

### Shades of Purple

Bold purple themes with bright, hand-picked accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Shades of Purple | `shades-of-purple` | Dark |
| Shades of Purple Super Dark | `shades-of-purple-super-dark` | Dark |

<details>
<summary><b>Shades of Purple</b> · <code>shades-of-purple</code> · dark</summary>

<br>

Rich purple with gold and pink highlights.

<p align="center">
  <img src="previews/shades-of-purple/shades-of-purple-desktop.svg" alt="Shades of Purple Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/shades-of-purple/shades-of-purple-terminal.svg" alt="Shades of Purple Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/shades-of-purple/shades-of-purple/windows-terminal.json) · [iTerm2](terminal/shades-of-purple/shades-of-purple/iterm2.itermcolors) · [Ghostty](terminal/shades-of-purple/shades-of-purple/ghostty) · [kitty](terminal/shades-of-purple/shades-of-purple/kitty.conf) · [Alacritty](terminal/shades-of-purple/shades-of-purple/alacritty.toml) · [WezTerm](terminal/shades-of-purple/shades-of-purple/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install shades-of-purple --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Shades of Purple Super Dark</b> · <code>shades-of-purple-super-dark</code> · dark</summary>

<br>

The same accents on a much darker base.

<p align="center">
  <img src="previews/shades-of-purple/shades-of-purple-super-dark-desktop.svg" alt="Shades of Purple Super Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/shades-of-purple/shades-of-purple-super-dark-terminal.svg" alt="Shades of Purple Super Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/shades-of-purple/shades-of-purple-super-dark/windows-terminal.json) · [iTerm2](terminal/shades-of-purple/shades-of-purple-super-dark/iterm2.itermcolors) · [Ghostty](terminal/shades-of-purple/shades-of-purple-super-dark/ghostty) · [kitty](terminal/shades-of-purple/shades-of-purple-super-dark/kitty.conf) · [Alacritty](terminal/shades-of-purple/shades-of-purple-super-dark/alacritty.toml) · [WezTerm](terminal/shades-of-purple/shades-of-purple-super-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install shades-of-purple-super-dark --marketplace Skynettheone/claude-themes
```

</details>

### Cobalt2

Wes Bos's famous blue-and-yellow theme.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Cobalt2 | `cobalt2` | Dark |

<details>
<summary><b>Cobalt2</b> · <code>cobalt2</code> · dark</summary>

<br>

Cobalt blue with bold yellow accents.

<p align="center">
  <img src="previews/cobalt2/cobalt2-desktop.svg" alt="Cobalt2 Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/cobalt2/cobalt2-terminal.svg" alt="Cobalt2 Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/cobalt2/cobalt2/windows-terminal.json) · [iTerm2](terminal/cobalt2/cobalt2/iterm2.itermcolors) · [Ghostty](terminal/cobalt2/cobalt2/ghostty) · [kitty](terminal/cobalt2/cobalt2/kitty.conf) · [Alacritty](terminal/cobalt2/cobalt2/alacritty.toml) · [WezTerm](terminal/cobalt2/cobalt2/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install cobalt2 --marketplace Skynettheone/claude-themes
```

</details>

### Nord

An arctic, north-bluish palette that's calm and clean.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Nord | `nord` | Dark |

<details>
<summary><b>Nord</b> · <code>nord</code> · dark</summary>

<br>

Polar-night grays with frosty blue accents.

<p align="center">
  <img src="previews/nord/nord-desktop.svg" alt="Nord Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/nord/nord-terminal.svg" alt="Nord Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/nord/nord/windows-terminal.json) · [iTerm2](terminal/nord/nord/iterm2.itermcolors) · [Ghostty](terminal/nord/nord/ghostty) · [kitty](terminal/nord/nord/kitty.conf) · [Alacritty](terminal/nord/nord/alacritty.toml) · [WezTerm](terminal/nord/nord/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install nord --marketplace Skynettheone/claude-themes
```

</details>

### Gruvbox

Retro groove colors: warm, earthy and easy on the eyes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Gruvbox Dark Medium | `gruvbox-dark-medium` | Dark |
| Gruvbox Dark Hard | `gruvbox-dark-hard` | Dark |
| Gruvbox Dark Soft | `gruvbox-dark-soft` | Dark |
| Gruvbox Light Medium | `gruvbox-light-medium` | Light |
| Gruvbox Light Hard | `gruvbox-light-hard` | Light |
| Gruvbox Light Soft | `gruvbox-light-soft` | Light |

<details>
<summary><b>Gruvbox Dark Medium</b> · <code>gruvbox-dark-medium</code> · dark</summary>

<br>

The classic dark Gruvbox.

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-medium-desktop.svg" alt="Gruvbox Dark Medium Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-medium-terminal.svg" alt="Gruvbox Dark Medium Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-dark-medium/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-dark-medium/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-dark-medium/ghostty) · [kitty](terminal/gruvbox/gruvbox-dark-medium/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-dark-medium/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-dark-medium/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-dark-medium --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Dark Hard</b> · <code>gruvbox-dark-hard</code> · dark</summary>

<br>

Dark Gruvbox with a deeper, higher-contrast base.

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-hard-desktop.svg" alt="Gruvbox Dark Hard Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-hard-terminal.svg" alt="Gruvbox Dark Hard Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-dark-hard/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-dark-hard/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-dark-hard/ghostty) · [kitty](terminal/gruvbox/gruvbox-dark-hard/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-dark-hard/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-dark-hard/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-dark-hard --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Dark Soft</b> · <code>gruvbox-dark-soft</code> · dark</summary>

<br>

Dark Gruvbox with a softer, lighter base.

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-soft-desktop.svg" alt="Gruvbox Dark Soft Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-dark-soft-terminal.svg" alt="Gruvbox Dark Soft Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-dark-soft/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-dark-soft/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-dark-soft/ghostty) · [kitty](terminal/gruvbox/gruvbox-dark-soft/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-dark-soft/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-dark-soft/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-dark-soft --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Light Medium</b> · <code>gruvbox-light-medium</code> · light</summary>

<br>

The classic light Gruvbox, on warm parchment.

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-medium-desktop.svg" alt="Gruvbox Light Medium Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-medium-terminal.svg" alt="Gruvbox Light Medium Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-light-medium/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-light-medium/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-light-medium/ghostty) · [kitty](terminal/gruvbox/gruvbox-light-medium/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-light-medium/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-light-medium/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-light-medium --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Light Hard</b> · <code>gruvbox-light-hard</code> · light</summary>

<br>

Light Gruvbox with a brighter, higher-contrast base.

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-hard-desktop.svg" alt="Gruvbox Light Hard Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-hard-terminal.svg" alt="Gruvbox Light Hard Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-light-hard/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-light-hard/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-light-hard/ghostty) · [kitty](terminal/gruvbox/gruvbox-light-hard/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-light-hard/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-light-hard/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-light-hard --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Light Soft</b> · <code>gruvbox-light-soft</code> · light</summary>

<br>

Light Gruvbox with a softer, darker base.

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-soft-desktop.svg" alt="Gruvbox Light Soft Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox/gruvbox-light-soft-terminal.svg" alt="Gruvbox Light Soft Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox/gruvbox-light-soft/windows-terminal.json) · [iTerm2](terminal/gruvbox/gruvbox-light-soft/iterm2.itermcolors) · [Ghostty](terminal/gruvbox/gruvbox-light-soft/ghostty) · [kitty](terminal/gruvbox/gruvbox-light-soft/kitty.conf) · [Alacritty](terminal/gruvbox/gruvbox-light-soft/alacritty.toml) · [WezTerm](terminal/gruvbox/gruvbox-light-soft/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-light-soft --marketplace Skynettheone/claude-themes
```

</details>

### Rosé Pine

All natural pine, faux fur and a bit of soho vibes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Rosé Pine | `rose-pine` | Dark |
| Rosé Pine Moon | `rose-pine-moon` | Dark |
| Rosé Pine Dawn | `rose-pine-dawn` | Light |

<details>
<summary><b>Rosé Pine</b> · <code>rose-pine</code> · dark</summary>

<br>

Dusky purple-black with rose and gold.

<p align="center">
  <img src="previews/rose-pine/rose-pine-desktop.svg" alt="Rosé Pine Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/rose-pine/rose-pine-terminal.svg" alt="Rosé Pine Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/rose-pine/rose-pine/windows-terminal.json) · [iTerm2](terminal/rose-pine/rose-pine/iterm2.itermcolors) · [Ghostty](terminal/rose-pine/rose-pine/ghostty) · [kitty](terminal/rose-pine/rose-pine/kitty.conf) · [Alacritty](terminal/rose-pine/rose-pine/alacritty.toml) · [WezTerm](terminal/rose-pine/rose-pine/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install rose-pine --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Rosé Pine Moon</b> · <code>rose-pine-moon</code> · dark</summary>

<br>

A lighter, moonlit Rosé Pine.

<p align="center">
  <img src="previews/rose-pine/rose-pine-moon-desktop.svg" alt="Rosé Pine Moon Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/rose-pine/rose-pine-moon-terminal.svg" alt="Rosé Pine Moon Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/rose-pine/rose-pine-moon/windows-terminal.json) · [iTerm2](terminal/rose-pine/rose-pine-moon/iterm2.itermcolors) · [Ghostty](terminal/rose-pine/rose-pine-moon/ghostty) · [kitty](terminal/rose-pine/rose-pine-moon/kitty.conf) · [Alacritty](terminal/rose-pine/rose-pine-moon/alacritty.toml) · [WezTerm](terminal/rose-pine/rose-pine-moon/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install rose-pine-moon --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Rosé Pine Dawn</b> · <code>rose-pine-dawn</code> · light</summary>

<br>

The light, dawn-pink Rosé Pine.

<p align="center">
  <img src="previews/rose-pine/rose-pine-dawn-desktop.svg" alt="Rosé Pine Dawn Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/rose-pine/rose-pine-dawn-terminal.svg" alt="Rosé Pine Dawn Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/rose-pine/rose-pine-dawn/windows-terminal.json) · [iTerm2](terminal/rose-pine/rose-pine-dawn/iterm2.itermcolors) · [Ghostty](terminal/rose-pine/rose-pine-dawn/ghostty) · [kitty](terminal/rose-pine/rose-pine-dawn/kitty.conf) · [Alacritty](terminal/rose-pine/rose-pine-dawn/alacritty.toml) · [WezTerm](terminal/rose-pine/rose-pine-dawn/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install rose-pine-dawn --marketplace Skynettheone/claude-themes
```

</details>

### Everforest

Green-based, warm and soft forest colors for long sessions.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Everforest Dark | `everforest-dark` | Dark |
| Everforest Light | `everforest-light` | Light |

<details>
<summary><b>Everforest Dark</b> · <code>everforest-dark</code> · dark</summary>

<br>

Mossy dark greens with warm accents.

<p align="center">
  <img src="previews/everforest/everforest-dark-desktop.svg" alt="Everforest Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/everforest/everforest-dark-terminal.svg" alt="Everforest Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/everforest/everforest-dark/windows-terminal.json) · [iTerm2](terminal/everforest/everforest-dark/iterm2.itermcolors) · [Ghostty](terminal/everforest/everforest-dark/ghostty) · [kitty](terminal/everforest/everforest-dark/kitty.conf) · [Alacritty](terminal/everforest/everforest-dark/alacritty.toml) · [WezTerm](terminal/everforest/everforest-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install everforest-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Everforest Light</b> · <code>everforest-light</code> · light</summary>

<br>

A warm, sunlit forest light theme.

<p align="center">
  <img src="previews/everforest/everforest-light-desktop.svg" alt="Everforest Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/everforest/everforest-light-terminal.svg" alt="Everforest Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/everforest/everforest-light/windows-terminal.json) · [iTerm2](terminal/everforest/everforest-light/iterm2.itermcolors) · [Ghostty](terminal/everforest/everforest-light/ghostty) · [kitty](terminal/everforest/everforest-light/kitty.conf) · [Alacritty](terminal/everforest/everforest-light/alacritty.toml) · [WezTerm](terminal/everforest/everforest-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install everforest-light --marketplace Skynettheone/claude-themes
```

</details>

### Noctis

A collection of carefully tuned themes, from deep blues to warm violets and soft lights.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Noctis | `noctis` | Dark |
| Noctis Azureus | `noctis-azureus` | Dark |
| Noctis Bordo | `noctis-bordo` | Dark |
| Noctis Obscuro | `noctis-obscuro` | Dark |
| Noctis Sereno | `noctis-sereno` | Dark |
| Noctis Uva | `noctis-uva` | Dark |
| Noctis Viola | `noctis-viola` | Dark |
| Noctis Minimus | `noctis-minimus` | Dark |
| Noctis Lux | `noctis-lux` | Light |
| Noctis Hibernus | `noctis-hibernus` | Light |
| Noctis Lilac | `noctis-lilac` | Light |

<details>
<summary><b>Noctis</b> · <code>noctis</code> · dark</summary>

<br>

Deep teal-blue, the original Noctis.

<p align="center">
  <img src="previews/noctis/noctis-desktop.svg" alt="Noctis Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-terminal.svg" alt="Noctis Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis/windows-terminal.json) · [iTerm2](terminal/noctis/noctis/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis/ghostty) · [kitty](terminal/noctis/noctis/kitty.conf) · [Alacritty](terminal/noctis/noctis/alacritty.toml) · [WezTerm](terminal/noctis/noctis/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Azureus</b> · <code>noctis-azureus</code> · dark</summary>

<br>

A dark azure blue Noctis.

<p align="center">
  <img src="previews/noctis/noctis-azureus-desktop.svg" alt="Noctis Azureus Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-azureus-terminal.svg" alt="Noctis Azureus Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-azureus/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-azureus/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-azureus/ghostty) · [kitty](terminal/noctis/noctis-azureus/kitty.conf) · [Alacritty](terminal/noctis/noctis-azureus/alacritty.toml) · [WezTerm](terminal/noctis/noctis-azureus/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-azureus --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Bordo</b> · <code>noctis-bordo</code> · dark</summary>

<br>

A deep wine-red Noctis.

<p align="center">
  <img src="previews/noctis/noctis-bordo-desktop.svg" alt="Noctis Bordo Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-bordo-terminal.svg" alt="Noctis Bordo Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-bordo/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-bordo/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-bordo/ghostty) · [kitty](terminal/noctis/noctis-bordo/kitty.conf) · [Alacritty](terminal/noctis/noctis-bordo/alacritty.toml) · [WezTerm](terminal/noctis/noctis-bordo/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-bordo --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Obscuro</b> · <code>noctis-obscuro</code> · dark</summary>

<br>

The darkest Noctis, almost black.

<p align="center">
  <img src="previews/noctis/noctis-obscuro-desktop.svg" alt="Noctis Obscuro Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-obscuro-terminal.svg" alt="Noctis Obscuro Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-obscuro/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-obscuro/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-obscuro/ghostty) · [kitty](terminal/noctis/noctis-obscuro/kitty.conf) · [Alacritty](terminal/noctis/noctis-obscuro/alacritty.toml) · [WezTerm](terminal/noctis/noctis-obscuro/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-obscuro --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Sereno</b> · <code>noctis-sereno</code> · dark</summary>

<br>

A calm, dark teal Noctis.

<p align="center">
  <img src="previews/noctis/noctis-sereno-desktop.svg" alt="Noctis Sereno Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-sereno-terminal.svg" alt="Noctis Sereno Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-sereno/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-sereno/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-sereno/ghostty) · [kitty](terminal/noctis/noctis-sereno/kitty.conf) · [Alacritty](terminal/noctis/noctis-sereno/alacritty.toml) · [WezTerm](terminal/noctis/noctis-sereno/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-sereno --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Uva</b> · <code>noctis-uva</code> · dark</summary>

<br>

A grape-purple Noctis.

<p align="center">
  <img src="previews/noctis/noctis-uva-desktop.svg" alt="Noctis Uva Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-uva-terminal.svg" alt="Noctis Uva Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-uva/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-uva/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-uva/ghostty) · [kitty](terminal/noctis/noctis-uva/kitty.conf) · [Alacritty](terminal/noctis/noctis-uva/alacritty.toml) · [WezTerm](terminal/noctis/noctis-uva/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-uva --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Viola</b> · <code>noctis-viola</code> · dark</summary>

<br>

A violet Noctis.

<p align="center">
  <img src="previews/noctis/noctis-viola-desktop.svg" alt="Noctis Viola Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-viola-terminal.svg" alt="Noctis Viola Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-viola/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-viola/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-viola/ghostty) · [kitty](terminal/noctis/noctis-viola/kitty.conf) · [Alacritty](terminal/noctis/noctis-viola/alacritty.toml) · [WezTerm](terminal/noctis/noctis-viola/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-viola --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Minimus</b> · <code>noctis-minimus</code> · dark</summary>

<br>

A minimal, muted slate Noctis.

<p align="center">
  <img src="previews/noctis/noctis-minimus-desktop.svg" alt="Noctis Minimus Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-minimus-terminal.svg" alt="Noctis Minimus Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-minimus/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-minimus/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-minimus/ghostty) · [kitty](terminal/noctis/noctis-minimus/kitty.conf) · [Alacritty](terminal/noctis/noctis-minimus/alacritty.toml) · [WezTerm](terminal/noctis/noctis-minimus/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-minimus --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Lux</b> · <code>noctis-lux</code> · light</summary>

<br>

A warm, light Noctis.

<p align="center">
  <img src="previews/noctis/noctis-lux-desktop.svg" alt="Noctis Lux Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-lux-terminal.svg" alt="Noctis Lux Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-lux/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-lux/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-lux/ghostty) · [kitty](terminal/noctis/noctis-lux/kitty.conf) · [Alacritty](terminal/noctis/noctis-lux/alacritty.toml) · [WezTerm](terminal/noctis/noctis-lux/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-lux --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Hibernus</b> · <code>noctis-hibernus</code> · light</summary>

<br>

A cool, wintry light Noctis.

<p align="center">
  <img src="previews/noctis/noctis-hibernus-desktop.svg" alt="Noctis Hibernus Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-hibernus-terminal.svg" alt="Noctis Hibernus Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-hibernus/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-hibernus/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-hibernus/ghostty) · [kitty](terminal/noctis/noctis-hibernus/kitty.conf) · [Alacritty](terminal/noctis/noctis-hibernus/alacritty.toml) · [WezTerm](terminal/noctis/noctis-hibernus/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-hibernus --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Noctis Lilac</b> · <code>noctis-lilac</code> · light</summary>

<br>

A soft lilac light Noctis.

<p align="center">
  <img src="previews/noctis/noctis-lilac-desktop.svg" alt="Noctis Lilac Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/noctis/noctis-lilac-terminal.svg" alt="Noctis Lilac Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/noctis/noctis-lilac/windows-terminal.json) · [iTerm2](terminal/noctis/noctis-lilac/iterm2.itermcolors) · [Ghostty](terminal/noctis/noctis-lilac/ghostty) · [kitty](terminal/noctis/noctis-lilac/kitty.conf) · [Alacritty](terminal/noctis/noctis-lilac/alacritty.toml) · [WezTerm](terminal/noctis/noctis-lilac/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install noctis-lilac --marketplace Skynettheone/claude-themes
```

</details>

### Vitesse

Muted, minimal themes from Anthony Fu, with calm greens and warm accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Vitesse Dark | `vitesse-dark` | Dark |
| Vitesse Dark Soft | `vitesse-dark-soft` | Dark |
| Vitesse Black | `vitesse-black` | Dark |
| Vitesse Light | `vitesse-light` | Light |
| Vitesse Light Soft | `vitesse-light-soft` | Light |

<details>
<summary><b>Vitesse Dark</b> · <code>vitesse-dark</code> · dark</summary>

<br>

The calm, muted dark Vitesse.

<p align="center">
  <img src="previews/vitesse/vitesse-dark-desktop.svg" alt="Vitesse Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vitesse/vitesse-dark-terminal.svg" alt="Vitesse Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vitesse/vitesse-dark/windows-terminal.json) · [iTerm2](terminal/vitesse/vitesse-dark/iterm2.itermcolors) · [Ghostty](terminal/vitesse/vitesse-dark/ghostty) · [kitty](terminal/vitesse/vitesse-dark/kitty.conf) · [Alacritty](terminal/vitesse/vitesse-dark/alacritty.toml) · [WezTerm](terminal/vitesse/vitesse-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vitesse-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Vitesse Dark Soft</b> · <code>vitesse-dark-soft</code> · dark</summary>

<br>

Vitesse Dark on a softer gray.

<p align="center">
  <img src="previews/vitesse/vitesse-dark-soft-desktop.svg" alt="Vitesse Dark Soft Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vitesse/vitesse-dark-soft-terminal.svg" alt="Vitesse Dark Soft Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vitesse/vitesse-dark-soft/windows-terminal.json) · [iTerm2](terminal/vitesse/vitesse-dark-soft/iterm2.itermcolors) · [Ghostty](terminal/vitesse/vitesse-dark-soft/ghostty) · [kitty](terminal/vitesse/vitesse-dark-soft/kitty.conf) · [Alacritty](terminal/vitesse/vitesse-dark-soft/alacritty.toml) · [WezTerm](terminal/vitesse/vitesse-dark-soft/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vitesse-dark-soft --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Vitesse Black</b> · <code>vitesse-black</code> · dark</summary>

<br>

Vitesse on true black.

<p align="center">
  <img src="previews/vitesse/vitesse-black-desktop.svg" alt="Vitesse Black Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vitesse/vitesse-black-terminal.svg" alt="Vitesse Black Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vitesse/vitesse-black/windows-terminal.json) · [iTerm2](terminal/vitesse/vitesse-black/iterm2.itermcolors) · [Ghostty](terminal/vitesse/vitesse-black/ghostty) · [kitty](terminal/vitesse/vitesse-black/kitty.conf) · [Alacritty](terminal/vitesse/vitesse-black/alacritty.toml) · [WezTerm](terminal/vitesse/vitesse-black/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vitesse-black --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Vitesse Light</b> · <code>vitesse-light</code> · light</summary>

<br>

The calm, muted light Vitesse.

<p align="center">
  <img src="previews/vitesse/vitesse-light-desktop.svg" alt="Vitesse Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vitesse/vitesse-light-terminal.svg" alt="Vitesse Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vitesse/vitesse-light/windows-terminal.json) · [iTerm2](terminal/vitesse/vitesse-light/iterm2.itermcolors) · [Ghostty](terminal/vitesse/vitesse-light/ghostty) · [kitty](terminal/vitesse/vitesse-light/kitty.conf) · [Alacritty](terminal/vitesse/vitesse-light/alacritty.toml) · [WezTerm](terminal/vitesse/vitesse-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vitesse-light --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Vitesse Light Soft</b> · <code>vitesse-light-soft</code> · light</summary>

<br>

Vitesse Light on a softer paper.

<p align="center">
  <img src="previews/vitesse/vitesse-light-soft-desktop.svg" alt="Vitesse Light Soft Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vitesse/vitesse-light-soft-terminal.svg" alt="Vitesse Light Soft Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vitesse/vitesse-light-soft/windows-terminal.json) · [iTerm2](terminal/vitesse/vitesse-light-soft/iterm2.itermcolors) · [Ghostty](terminal/vitesse/vitesse-light-soft/ghostty) · [kitty](terminal/vitesse/vitesse-light-soft/kitty.conf) · [Alacritty](terminal/vitesse/vitesse-light-soft/alacritty.toml) · [WezTerm](terminal/vitesse/vitesse-light-soft/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vitesse-light-soft --marketplace Skynettheone/claude-themes
```

</details>

### Palenight

The elegant, juicy Material Palenight colors.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Palenight | `palenight` | Dark |
| Palenight Mild Contrast | `palenight-mild-contrast` | Dark |

<details>
<summary><b>Palenight</b> · <code>palenight</code> · dark</summary>

<br>

Soft indigo with juicy pastel accents.

<p align="center">
  <img src="previews/palenight/palenight-desktop.svg" alt="Palenight Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/palenight/palenight-terminal.svg" alt="Palenight Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/palenight/palenight/windows-terminal.json) · [iTerm2](terminal/palenight/palenight/iterm2.itermcolors) · [Ghostty](terminal/palenight/palenight/ghostty) · [kitty](terminal/palenight/palenight/kitty.conf) · [Alacritty](terminal/palenight/palenight/alacritty.toml) · [WezTerm](terminal/palenight/palenight/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install palenight --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Palenight Mild Contrast</b> · <code>palenight-mild-contrast</code> · dark</summary>

<br>

Palenight with a darker, framed sidebar.

<p align="center">
  <img src="previews/palenight/palenight-mild-contrast-desktop.svg" alt="Palenight Mild Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/palenight/palenight-mild-contrast-terminal.svg" alt="Palenight Mild Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/palenight/palenight-mild-contrast/windows-terminal.json) · [iTerm2](terminal/palenight/palenight-mild-contrast/iterm2.itermcolors) · [Ghostty](terminal/palenight/palenight-mild-contrast/ghostty) · [kitty](terminal/palenight/palenight-mild-contrast/kitty.conf) · [Alacritty](terminal/palenight/palenight-mild-contrast/alacritty.toml) · [WezTerm](terminal/palenight/palenight-mild-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install palenight-mild-contrast --marketplace Skynettheone/claude-themes
```

</details>

### One Monokai

A cross between Monokai and One Dark.

| Theme | Plugin | Mode |
| --- | --- | --- |
| One Monokai | `one-monokai` | Dark |

<details>
<summary><b>One Monokai</b> · <code>one-monokai</code> · dark</summary>

<br>

One Dark's base with Monokai's vivid accents.

<p align="center">
  <img src="previews/one-monokai/one-monokai-desktop.svg" alt="One Monokai Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/one-monokai/one-monokai-terminal.svg" alt="One Monokai Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/one-monokai/one-monokai/windows-terminal.json) · [iTerm2](terminal/one-monokai/one-monokai/iterm2.itermcolors) · [Ghostty](terminal/one-monokai/one-monokai/ghostty) · [kitty](terminal/one-monokai/one-monokai/kitty.conf) · [Alacritty](terminal/one-monokai/one-monokai/alacritty.toml) · [WezTerm](terminal/one-monokai/one-monokai/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install one-monokai --marketplace Skynettheone/claude-themes
```

</details>

### Andromeda

A dark theme with a taste of the universe.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Andromeda | `andromeda` | Dark |

<details>
<summary><b>Andromeda</b> · <code>andromeda</code> · dark</summary>

<br>

Deep space gray with neon cyan, pink and yellow.

<p align="center">
  <img src="previews/andromeda/andromeda-desktop.svg" alt="Andromeda Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/andromeda/andromeda-terminal.svg" alt="Andromeda Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/andromeda/andromeda/windows-terminal.json) · [iTerm2](terminal/andromeda/andromeda/iterm2.itermcolors) · [Ghostty](terminal/andromeda/andromeda/ghostty) · [kitty](terminal/andromeda/andromeda/kitty.conf) · [Alacritty](terminal/andromeda/andromeda/alacritty.toml) · [WezTerm](terminal/andromeda/andromeda/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install andromeda --marketplace Skynettheone/claude-themes
```

</details>

### Houston

The Astro team's dark theme, named after their mascot.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Houston | `houston` | Dark |

<details>
<summary><b>Houston</b> · <code>houston</code> · dark</summary>

<br>

Deep space blue with bright, playful accents.

<p align="center">
  <img src="previews/houston/houston-desktop.svg" alt="Houston Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/houston/houston-terminal.svg" alt="Houston Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/houston/houston/windows-terminal.json) · [iTerm2](terminal/houston/houston/iterm2.itermcolors) · [Ghostty](terminal/houston/houston/ghostty) · [kitty](terminal/houston/houston/kitty.conf) · [Alacritty](terminal/houston/houston/alacritty.toml) · [WezTerm](terminal/houston/houston/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install houston --marketplace Skynettheone/claude-themes
```

</details>

### Darcula

The JetBrains Darcula look, ported to VS Code.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Darcula | `darcula` | Dark |

<details>
<summary><b>Darcula</b> · <code>darcula</code> · dark</summary>

<br>

JetBrains' warm charcoal with orange and gold.

<p align="center">
  <img src="previews/darcula/darcula-desktop.svg" alt="Darcula Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/darcula/darcula-terminal.svg" alt="Darcula Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/darcula/darcula/windows-terminal.json) · [iTerm2](terminal/darcula/darcula/iterm2.itermcolors) · [Ghostty](terminal/darcula/darcula/ghostty) · [kitty](terminal/darcula/darcula/kitty.conf) · [Alacritty](terminal/darcula/darcula/alacritty.toml) · [WezTerm](terminal/darcula/darcula/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install darcula --marketplace Skynettheone/claude-themes
```

</details>

### Min

Minimal themes that keep color for what matters.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Min Dark | `min-dark` | Dark |
| Min Light | `min-light` | Light |

<details>
<summary><b>Min Dark</b> · <code>min-dark</code> · dark</summary>

<br>

A minimal near-black theme.

<p align="center">
  <img src="previews/min/min-dark-desktop.svg" alt="Min Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/min/min-dark-terminal.svg" alt="Min Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/min/min-dark/windows-terminal.json) · [iTerm2](terminal/min/min-dark/iterm2.itermcolors) · [Ghostty](terminal/min/min-dark/ghostty) · [kitty](terminal/min/min-dark/kitty.conf) · [Alacritty](terminal/min/min-dark/alacritty.toml) · [WezTerm](terminal/min/min-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install min-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Min Light</b> · <code>min-light</code> · light</summary>

<br>

A minimal white theme.

<p align="center">
  <img src="previews/min/min-light-desktop.svg" alt="Min Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/min/min-light-terminal.svg" alt="Min Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/min/min-light/windows-terminal.json) · [iTerm2](terminal/min/min-light/iterm2.itermcolors) · [Ghostty](terminal/min/min-light/ghostty) · [kitty](terminal/min/min-light/kitty.conf) · [Alacritty](terminal/min/min-light/alacritty.toml) · [WezTerm](terminal/min/min-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install min-light --marketplace Skynettheone/claude-themes
```

</details>

### VS Code

The themes that ship with Visual Studio Code itself.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Dark Modern | `vscode-dark-modern` | Dark |
| Light Modern | `vscode-light-modern` | Light |
| Dark+ | `vscode-dark-plus` | Dark |
| Light+ | `vscode-light-plus` | Light |
| Monokai | `vscode-monokai` | Dark |
| Solarized Dark | `vscode-solarized-dark` | Dark |
| Solarized Light | `vscode-solarized-light` | Light |
| Abyss | `vscode-abyss` | Dark |
| Kimbie Dark | `vscode-kimbie-dark` | Dark |
| Tomorrow Night Blue | `vscode-tomorrow-night-blue` | Dark |
| Quiet Light | `vscode-quiet-light` | Light |
| Dark High Contrast | `vscode-dark-high-contrast` | Dark, high contrast |
| Light High Contrast | `vscode-light-high-contrast` | Light, high contrast |

<details>
<summary><b>Dark Modern</b> · <code>vscode-dark-modern</code> · dark</summary>

<br>

VS Code's current default dark theme.

<p align="center">
  <img src="previews/vscode/vscode-dark-modern-desktop.svg" alt="Dark Modern Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-dark-modern-terminal.svg" alt="Dark Modern Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-dark-modern/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-dark-modern/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-dark-modern/ghostty) · [kitty](terminal/vscode/vscode-dark-modern/kitty.conf) · [Alacritty](terminal/vscode/vscode-dark-modern/alacritty.toml) · [WezTerm](terminal/vscode/vscode-dark-modern/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-dark-modern --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Light Modern</b> · <code>vscode-light-modern</code> · light</summary>

<br>

VS Code's current default light theme.

<p align="center">
  <img src="previews/vscode/vscode-light-modern-desktop.svg" alt="Light Modern Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-light-modern-terminal.svg" alt="Light Modern Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-light-modern/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-light-modern/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-light-modern/ghostty) · [kitty](terminal/vscode/vscode-light-modern/kitty.conf) · [Alacritty](terminal/vscode/vscode-light-modern/alacritty.toml) · [WezTerm](terminal/vscode/vscode-light-modern/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-light-modern --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Dark+</b> · <code>vscode-dark-plus</code> · dark</summary>

<br>

VS Code's classic default dark theme.

<p align="center">
  <img src="previews/vscode/vscode-dark-plus-desktop.svg" alt="Dark+ Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-dark-plus-terminal.svg" alt="Dark+ Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-dark-plus/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-dark-plus/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-dark-plus/ghostty) · [kitty](terminal/vscode/vscode-dark-plus/kitty.conf) · [Alacritty](terminal/vscode/vscode-dark-plus/alacritty.toml) · [WezTerm](terminal/vscode/vscode-dark-plus/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-dark-plus --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Light+</b> · <code>vscode-light-plus</code> · light</summary>

<br>

VS Code's classic default light theme.

<p align="center">
  <img src="previews/vscode/vscode-light-plus-desktop.svg" alt="Light+ Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-light-plus-terminal.svg" alt="Light+ Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-light-plus/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-light-plus/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-light-plus/ghostty) · [kitty](terminal/vscode/vscode-light-plus/kitty.conf) · [Alacritty](terminal/vscode/vscode-light-plus/alacritty.toml) · [WezTerm](terminal/vscode/vscode-light-plus/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-light-plus --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Monokai</b> · <code>vscode-monokai</code> · dark</summary>

<br>

The timeless Monokai, as bundled with VS Code.

<p align="center">
  <img src="previews/vscode/vscode-monokai-desktop.svg" alt="Monokai Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-monokai-terminal.svg" alt="Monokai Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-monokai/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-monokai/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-monokai/ghostty) · [kitty](terminal/vscode/vscode-monokai/kitty.conf) · [Alacritty](terminal/vscode/vscode-monokai/alacritty.toml) · [WezTerm](terminal/vscode/vscode-monokai/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-monokai --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Solarized Dark</b> · <code>vscode-solarized-dark</code> · dark</summary>

<br>

Ethan Schoonover's Solarized, dark.

<p align="center">
  <img src="previews/vscode/vscode-solarized-dark-desktop.svg" alt="Solarized Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-solarized-dark-terminal.svg" alt="Solarized Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-solarized-dark/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-solarized-dark/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-solarized-dark/ghostty) · [kitty](terminal/vscode/vscode-solarized-dark/kitty.conf) · [Alacritty](terminal/vscode/vscode-solarized-dark/alacritty.toml) · [WezTerm](terminal/vscode/vscode-solarized-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-solarized-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Solarized Light</b> · <code>vscode-solarized-light</code> · light</summary>

<br>

Ethan Schoonover's Solarized, light.

<p align="center">
  <img src="previews/vscode/vscode-solarized-light-desktop.svg" alt="Solarized Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-solarized-light-terminal.svg" alt="Solarized Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-solarized-light/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-solarized-light/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-solarized-light/ghostty) · [kitty](terminal/vscode/vscode-solarized-light/kitty.conf) · [Alacritty](terminal/vscode/vscode-solarized-light/alacritty.toml) · [WezTerm](terminal/vscode/vscode-solarized-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-solarized-light --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Abyss</b> · <code>vscode-abyss</code> · dark</summary>

<br>

A deep, ocean-floor navy.

<p align="center">
  <img src="previews/vscode/vscode-abyss-desktop.svg" alt="Abyss Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-abyss-terminal.svg" alt="Abyss Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-abyss/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-abyss/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-abyss/ghostty) · [kitty](terminal/vscode/vscode-abyss/kitty.conf) · [Alacritty](terminal/vscode/vscode-abyss/alacritty.toml) · [WezTerm](terminal/vscode/vscode-abyss/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-abyss --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Kimbie Dark</b> · <code>vscode-kimbie-dark</code> · dark</summary>

<br>

Warm, earthy browns.

<p align="center">
  <img src="previews/vscode/vscode-kimbie-dark-desktop.svg" alt="Kimbie Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-kimbie-dark-terminal.svg" alt="Kimbie Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-kimbie-dark/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-kimbie-dark/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-kimbie-dark/ghostty) · [kitty](terminal/vscode/vscode-kimbie-dark/kitty.conf) · [Alacritty](terminal/vscode/vscode-kimbie-dark/alacritty.toml) · [WezTerm](terminal/vscode/vscode-kimbie-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-kimbie-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Tomorrow Night Blue</b> · <code>vscode-tomorrow-night-blue</code> · dark</summary>

<br>

Bright blue with pastel accents.

<p align="center">
  <img src="previews/vscode/vscode-tomorrow-night-blue-desktop.svg" alt="Tomorrow Night Blue Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-tomorrow-night-blue-terminal.svg" alt="Tomorrow Night Blue Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-tomorrow-night-blue/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-tomorrow-night-blue/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-tomorrow-night-blue/ghostty) · [kitty](terminal/vscode/vscode-tomorrow-night-blue/kitty.conf) · [Alacritty](terminal/vscode/vscode-tomorrow-night-blue/alacritty.toml) · [WezTerm](terminal/vscode/vscode-tomorrow-night-blue/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-tomorrow-night-blue --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Quiet Light</b> · <code>vscode-quiet-light</code> · light</summary>

<br>

A calm, soft light theme.

<p align="center">
  <img src="previews/vscode/vscode-quiet-light-desktop.svg" alt="Quiet Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-quiet-light-terminal.svg" alt="Quiet Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-quiet-light/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-quiet-light/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-quiet-light/ghostty) · [kitty](terminal/vscode/vscode-quiet-light/kitty.conf) · [Alacritty](terminal/vscode/vscode-quiet-light/alacritty.toml) · [WezTerm](terminal/vscode/vscode-quiet-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-quiet-light --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Dark High Contrast</b> · <code>vscode-dark-high-contrast</code> · dark, high contrast</summary>

<br>

VS Code's high-contrast dark theme.

<p align="center">
  <img src="previews/vscode/vscode-dark-high-contrast-desktop.svg" alt="Dark High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-dark-high-contrast-terminal.svg" alt="Dark High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-dark-high-contrast/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-dark-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-dark-high-contrast/ghostty) · [kitty](terminal/vscode/vscode-dark-high-contrast/kitty.conf) · [Alacritty](terminal/vscode/vscode-dark-high-contrast/alacritty.toml) · [WezTerm](terminal/vscode/vscode-dark-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-dark-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Light High Contrast</b> · <code>vscode-light-high-contrast</code> · light, high contrast</summary>

<br>

VS Code's high-contrast light theme.

<p align="center">
  <img src="previews/vscode/vscode-light-high-contrast-desktop.svg" alt="Light High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vscode/vscode-light-high-contrast-terminal.svg" alt="Light High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vscode/vscode-light-high-contrast/windows-terminal.json) · [iTerm2](terminal/vscode/vscode-light-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/vscode/vscode-light-high-contrast/ghostty) · [kitty](terminal/vscode/vscode-light-high-contrast/kitty.conf) · [Alacritty](terminal/vscode/vscode-light-high-contrast/alacritty.toml) · [WezTerm](terminal/vscode/vscode-light-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vscode-light-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

### Kanagawa

Dark colors inspired by Katsushika Hokusai's famous painting, The Great Wave off Kanagawa.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Kanagawa | `kanagawa` | Dark |

<details>
<summary><b>Kanagawa</b> · <code>kanagawa</code> · dark</summary>

<br>

Ink-blue night with faded wave, sakura and autumn tones.

<p align="center">
  <img src="previews/kanagawa/kanagawa-desktop.svg" alt="Kanagawa Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/kanagawa/kanagawa-terminal.svg" alt="Kanagawa Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/kanagawa/kanagawa/windows-terminal.json) · [iTerm2](terminal/kanagawa/kanagawa/iterm2.itermcolors) · [Ghostty](terminal/kanagawa/kanagawa/ghostty) · [kitty](terminal/kanagawa/kanagawa/kitty.conf) · [Alacritty](terminal/kanagawa/kanagawa/alacritty.toml) · [WezTerm](terminal/kanagawa/kanagawa/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install kanagawa --marketplace Skynettheone/claude-themes
```

</details>

### Poimandres

Minimal, frameless dark themes from the pmndrs collective.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Poimandres | `poimandres` | Dark |
| Poimandres Storm | `poimandres-storm` | Dark |

<details>
<summary><b>Poimandres</b> · <code>poimandres</code> · dark</summary>

<br>

Deep blue-gray with soft teal and mint accents.

<p align="center">
  <img src="previews/poimandres/poimandres-desktop.svg" alt="Poimandres Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/poimandres/poimandres-terminal.svg" alt="Poimandres Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/poimandres/poimandres/windows-terminal.json) · [iTerm2](terminal/poimandres/poimandres/iterm2.itermcolors) · [Ghostty](terminal/poimandres/poimandres/ghostty) · [kitty](terminal/poimandres/poimandres/kitty.conf) · [Alacritty](terminal/poimandres/poimandres/alacritty.toml) · [WezTerm](terminal/poimandres/poimandres/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install poimandres --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Poimandres Storm</b> · <code>poimandres-storm</code> · dark</summary>

<br>

A lighter, stormier Poimandres.

<p align="center">
  <img src="previews/poimandres/poimandres-storm-desktop.svg" alt="Poimandres Storm Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/poimandres/poimandres-storm-terminal.svg" alt="Poimandres Storm Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/poimandres/poimandres-storm/windows-terminal.json) · [iTerm2](terminal/poimandres/poimandres-storm/iterm2.itermcolors) · [Ghostty](terminal/poimandres/poimandres-storm/ghostty) · [kitty](terminal/poimandres/poimandres-storm/kitty.conf) · [Alacritty](terminal/poimandres/poimandres-storm/alacritty.toml) · [WezTerm](terminal/poimandres/poimandres-storm/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install poimandres-storm --marketplace Skynettheone/claude-themes
```

</details>

### Sonokai

High-contrast, vivid themes based on Monokai Pro, in six styles.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Sonokai | `sonokai` | Dark |
| Sonokai Shusia | `sonokai-shusia` | Dark |
| Sonokai Andromeda | `sonokai-andromeda` | Dark |
| Sonokai Atlantis | `sonokai-atlantis` | Dark |
| Sonokai Maia | `sonokai-maia` | Dark |
| Sonokai Espresso | `sonokai-espresso` | Dark |

<details>
<summary><b>Sonokai</b> · <code>sonokai</code> · dark</summary>

<br>

The default Sonokai: Monokai colors on a cool charcoal.

<p align="center">
  <img src="previews/sonokai/sonokai-desktop.svg" alt="Sonokai Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-terminal.svg" alt="Sonokai Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai/ghostty) · [kitty](terminal/sonokai/sonokai/kitty.conf) · [Alacritty](terminal/sonokai/sonokai/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Sonokai Shusia</b> · <code>sonokai-shusia</code> · dark</summary>

<br>

Warm charcoal with Monokai Pro's soft pastels.

<p align="center">
  <img src="previews/sonokai/sonokai-shusia-desktop.svg" alt="Sonokai Shusia Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-shusia-terminal.svg" alt="Sonokai Shusia Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai-shusia/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai-shusia/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai-shusia/ghostty) · [kitty](terminal/sonokai/sonokai-shusia/kitty.conf) · [Alacritty](terminal/sonokai/sonokai-shusia/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai-shusia/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai-shusia --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Sonokai Andromeda</b> · <code>sonokai-andromeda</code> · dark</summary>

<br>

A deep blue-gray Sonokai.

<p align="center">
  <img src="previews/sonokai/sonokai-andromeda-desktop.svg" alt="Sonokai Andromeda Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-andromeda-terminal.svg" alt="Sonokai Andromeda Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai-andromeda/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai-andromeda/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai-andromeda/ghostty) · [kitty](terminal/sonokai/sonokai-andromeda/kitty.conf) · [Alacritty](terminal/sonokai/sonokai-andromeda/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai-andromeda/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai-andromeda --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Sonokai Atlantis</b> · <code>sonokai-atlantis</code> · dark</summary>

<br>

An ocean-blue Sonokai.

<p align="center">
  <img src="previews/sonokai/sonokai-atlantis-desktop.svg" alt="Sonokai Atlantis Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-atlantis-terminal.svg" alt="Sonokai Atlantis Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai-atlantis/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai-atlantis/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai-atlantis/ghostty) · [kitty](terminal/sonokai/sonokai-atlantis/kitty.conf) · [Alacritty](terminal/sonokai/sonokai-atlantis/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai-atlantis/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai-atlantis --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Sonokai Maia</b> · <code>sonokai-maia</code> · dark</summary>

<br>

A teal-tinted Sonokai.

<p align="center">
  <img src="previews/sonokai/sonokai-maia-desktop.svg" alt="Sonokai Maia Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-maia-terminal.svg" alt="Sonokai Maia Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai-maia/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai-maia/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai-maia/ghostty) · [kitty](terminal/sonokai/sonokai-maia/kitty.conf) · [Alacritty](terminal/sonokai/sonokai-maia/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai-maia/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai-maia --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Sonokai Espresso</b> · <code>sonokai-espresso</code> · dark</summary>

<br>

A coffee-brown Sonokai.

<p align="center">
  <img src="previews/sonokai/sonokai-espresso-desktop.svg" alt="Sonokai Espresso Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/sonokai/sonokai-espresso-terminal.svg" alt="Sonokai Espresso Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/sonokai/sonokai-espresso/windows-terminal.json) · [iTerm2](terminal/sonokai/sonokai-espresso/iterm2.itermcolors) · [Ghostty](terminal/sonokai/sonokai-espresso/ghostty) · [kitty](terminal/sonokai/sonokai-espresso/kitty.conf) · [Alacritty](terminal/sonokai/sonokai-espresso/alacritty.toml) · [WezTerm](terminal/sonokai/sonokai-espresso/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install sonokai-espresso --marketplace Skynettheone/claude-themes
```

</details>

### Gruvbox Material

Gruvbox with softer, material-inspired contrast.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Gruvbox Material Dark | `gruvbox-material-dark` | Dark |
| Gruvbox Material Light | `gruvbox-material-light` | Light |

<details>
<summary><b>Gruvbox Material Dark</b> · <code>gruvbox-material-dark</code> · dark</summary>

<br>

Gruvbox's warm retro colors, softened.

<p align="center">
  <img src="previews/gruvbox-material/gruvbox-material-dark-desktop.svg" alt="Gruvbox Material Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox-material/gruvbox-material-dark-terminal.svg" alt="Gruvbox Material Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox-material/gruvbox-material-dark/windows-terminal.json) · [iTerm2](terminal/gruvbox-material/gruvbox-material-dark/iterm2.itermcolors) · [Ghostty](terminal/gruvbox-material/gruvbox-material-dark/ghostty) · [kitty](terminal/gruvbox-material/gruvbox-material-dark/kitty.conf) · [Alacritty](terminal/gruvbox-material/gruvbox-material-dark/alacritty.toml) · [WezTerm](terminal/gruvbox-material/gruvbox-material-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-material-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Gruvbox Material Light</b> · <code>gruvbox-material-light</code> · light</summary>

<br>

A soft parchment light Gruvbox.

<p align="center">
  <img src="previews/gruvbox-material/gruvbox-material-light-desktop.svg" alt="Gruvbox Material Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/gruvbox-material/gruvbox-material-light-terminal.svg" alt="Gruvbox Material Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/gruvbox-material/gruvbox-material-light/windows-terminal.json) · [iTerm2](terminal/gruvbox-material/gruvbox-material-light/iterm2.itermcolors) · [Ghostty](terminal/gruvbox-material/gruvbox-material-light/ghostty) · [kitty](terminal/gruvbox-material/gruvbox-material-light/kitty.conf) · [Alacritty](terminal/gruvbox-material/gruvbox-material-light/alacritty.toml) · [WezTerm](terminal/gruvbox-material/gruvbox-material-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install gruvbox-material-light --marketplace Skynettheone/claude-themes
```

</details>

### Slack

The colors of Slack's own sidebar themes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Slack Aubergine Dark | `slack-aubergine-dark` | Dark |
| Slack Dark Mode | `slack-dark-mode` | Dark |
| Slack Ochin | `slack-ochin` | Light |
| Slack Hoth | `slack-hoth` | Light |
| Slack Protanopia & Deuteranopia | `slack-protanopia-deuteranopia` | Light |
| Slack Tritanopia | `slack-tritanopia` | Light |

<details>
<summary><b>Slack Aubergine Dark</b> · <code>slack-aubergine-dark</code> · dark</summary>

<br>

Slack's classic aubergine, dark.

<p align="center">
  <img src="previews/slack/slack-aubergine-dark-desktop.svg" alt="Slack Aubergine Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-aubergine-dark-terminal.svg" alt="Slack Aubergine Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-aubergine-dark/windows-terminal.json) · [iTerm2](terminal/slack/slack-aubergine-dark/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-aubergine-dark/ghostty) · [kitty](terminal/slack/slack-aubergine-dark/kitty.conf) · [Alacritty](terminal/slack/slack-aubergine-dark/alacritty.toml) · [WezTerm](terminal/slack/slack-aubergine-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-aubergine-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Slack Dark Mode</b> · <code>slack-dark-mode</code> · dark</summary>

<br>

Slack's own dark mode.

<p align="center">
  <img src="previews/slack/slack-dark-mode-desktop.svg" alt="Slack Dark Mode Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-dark-mode-terminal.svg" alt="Slack Dark Mode Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-dark-mode/windows-terminal.json) · [iTerm2](terminal/slack/slack-dark-mode/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-dark-mode/ghostty) · [kitty](terminal/slack/slack-dark-mode/kitty.conf) · [Alacritty](terminal/slack/slack-dark-mode/alacritty.toml) · [WezTerm](terminal/slack/slack-dark-mode/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-dark-mode --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Slack Ochin</b> · <code>slack-ochin</code> · light</summary>

<br>

A calm, light blue-gray Slack theme.

<p align="center">
  <img src="previews/slack/slack-ochin-desktop.svg" alt="Slack Ochin Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-ochin-terminal.svg" alt="Slack Ochin Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-ochin/windows-terminal.json) · [iTerm2](terminal/slack/slack-ochin/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-ochin/ghostty) · [kitty](terminal/slack/slack-ochin/kitty.conf) · [Alacritty](terminal/slack/slack-ochin/alacritty.toml) · [WezTerm](terminal/slack/slack-ochin/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-ochin --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Slack Hoth</b> · <code>slack-hoth</code> · light</summary>

<br>

A crisp, snowy light Slack theme.

<p align="center">
  <img src="previews/slack/slack-hoth-desktop.svg" alt="Slack Hoth Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-hoth-terminal.svg" alt="Slack Hoth Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-hoth/windows-terminal.json) · [iTerm2](terminal/slack/slack-hoth/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-hoth/ghostty) · [kitty](terminal/slack/slack-hoth/kitty.conf) · [Alacritty](terminal/slack/slack-hoth/alacritty.toml) · [WezTerm](terminal/slack/slack-hoth/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-hoth --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Slack Protanopia & Deuteranopia</b> · <code>slack-protanopia-deuteranopia</code> · light</summary>

<br>

Slack's dark theme for red-green color blindness.

<p align="center">
  <img src="previews/slack/slack-protanopia-deuteranopia-desktop.svg" alt="Slack Protanopia & Deuteranopia Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-protanopia-deuteranopia-terminal.svg" alt="Slack Protanopia & Deuteranopia Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-protanopia-deuteranopia/windows-terminal.json) · [iTerm2](terminal/slack/slack-protanopia-deuteranopia/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-protanopia-deuteranopia/ghostty) · [kitty](terminal/slack/slack-protanopia-deuteranopia/kitty.conf) · [Alacritty](terminal/slack/slack-protanopia-deuteranopia/alacritty.toml) · [WezTerm](terminal/slack/slack-protanopia-deuteranopia/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-protanopia-deuteranopia --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Slack Tritanopia</b> · <code>slack-tritanopia</code> · light</summary>

<br>

Slack's dark theme for blue-yellow color blindness.

<p align="center">
  <img src="previews/slack/slack-tritanopia-desktop.svg" alt="Slack Tritanopia Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/slack/slack-tritanopia-terminal.svg" alt="Slack Tritanopia Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/slack/slack-tritanopia/windows-terminal.json) · [iTerm2](terminal/slack/slack-tritanopia/iterm2.itermcolors) · [Ghostty](terminal/slack/slack-tritanopia/ghostty) · [kitty](terminal/slack/slack-tritanopia/kitty.conf) · [Alacritty](terminal/slack/slack-tritanopia/alacritty.toml) · [WezTerm](terminal/slack/slack-tritanopia/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install slack-tritanopia --marketplace Skynettheone/claude-themes
```

</details>

### Cobalt Next

A modern take on Cobalt2's blues.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Cobalt Next | `cobalt-next` | Dark |
| Cobalt Next Dark | `cobalt-next-dark` | Dark |
| Cobalt Next Minimal | `cobalt-next-minimal` | Dark |

<details>
<summary><b>Cobalt Next</b> · <code>cobalt-next</code> · dark</summary>

<br>

Navy blue with bright, modern accents.

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-desktop.svg" alt="Cobalt Next Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-terminal.svg" alt="Cobalt Next Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/cobalt-next/cobalt-next/windows-terminal.json) · [iTerm2](terminal/cobalt-next/cobalt-next/iterm2.itermcolors) · [Ghostty](terminal/cobalt-next/cobalt-next/ghostty) · [kitty](terminal/cobalt-next/cobalt-next/kitty.conf) · [Alacritty](terminal/cobalt-next/cobalt-next/alacritty.toml) · [WezTerm](terminal/cobalt-next/cobalt-next/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install cobalt-next --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Cobalt Next Dark</b> · <code>cobalt-next-dark</code> · dark</summary>

<br>

A darker Cobalt Next.

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-dark-desktop.svg" alt="Cobalt Next Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-dark-terminal.svg" alt="Cobalt Next Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/cobalt-next/cobalt-next-dark/windows-terminal.json) · [iTerm2](terminal/cobalt-next/cobalt-next-dark/iterm2.itermcolors) · [Ghostty](terminal/cobalt-next/cobalt-next-dark/ghostty) · [kitty](terminal/cobalt-next/cobalt-next-dark/kitty.conf) · [Alacritty](terminal/cobalt-next/cobalt-next-dark/alacritty.toml) · [WezTerm](terminal/cobalt-next/cobalt-next-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install cobalt-next-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Cobalt Next Minimal</b> · <code>cobalt-next-minimal</code> · dark</summary>

<br>

A quieter, minimal Cobalt Next.

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-minimal-desktop.svg" alt="Cobalt Next Minimal Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/cobalt-next/cobalt-next-minimal-terminal.svg" alt="Cobalt Next Minimal Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/cobalt-next/cobalt-next-minimal/windows-terminal.json) · [iTerm2](terminal/cobalt-next/cobalt-next-minimal/iterm2.itermcolors) · [Ghostty](terminal/cobalt-next/cobalt-next-minimal/ghostty) · [kitty](terminal/cobalt-next/cobalt-next-minimal/kitty.conf) · [Alacritty](terminal/cobalt-next/cobalt-next-minimal/alacritty.toml) · [WezTerm](terminal/cobalt-next/cobalt-next-minimal/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install cobalt-next-minimal --marketplace Skynettheone/claude-themes
```

</details>

### macOS Modern

Xcode's colors and macOS's look, for dark and light.

| Theme | Plugin | Mode |
| --- | --- | --- |
| macOS Modern Dark | `macos-modern-dark` | Dark |
| macOS Modern Dark Civic | `macos-modern-dark-civic` | Dark |
| macOS Modern Light | `macos-modern-light` | Light |

<details>
<summary><b>macOS Modern Dark</b> · <code>macos-modern-dark</code> · dark</summary>

<br>

Xcode's default dark colors on macOS's dark gray.

<p align="center">
  <img src="previews/macos-modern/macos-modern-dark-desktop.svg" alt="macOS Modern Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/macos-modern/macos-modern-dark-terminal.svg" alt="macOS Modern Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/macos-modern/macos-modern-dark/windows-terminal.json) · [iTerm2](terminal/macos-modern/macos-modern-dark/iterm2.itermcolors) · [Ghostty](terminal/macos-modern/macos-modern-dark/ghostty) · [kitty](terminal/macos-modern/macos-modern-dark/kitty.conf) · [Alacritty](terminal/macos-modern/macos-modern-dark/alacritty.toml) · [WezTerm](terminal/macos-modern/macos-modern-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install macos-modern-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>macOS Modern Dark Civic</b> · <code>macos-modern-dark-civic</code> · dark</summary>

<br>

Xcode's Civic colors on macOS's dark gray.

<p align="center">
  <img src="previews/macos-modern/macos-modern-dark-civic-desktop.svg" alt="macOS Modern Dark Civic Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/macos-modern/macos-modern-dark-civic-terminal.svg" alt="macOS Modern Dark Civic Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/macos-modern/macos-modern-dark-civic/windows-terminal.json) · [iTerm2](terminal/macos-modern/macos-modern-dark-civic/iterm2.itermcolors) · [Ghostty](terminal/macos-modern/macos-modern-dark-civic/ghostty) · [kitty](terminal/macos-modern/macos-modern-dark-civic/kitty.conf) · [Alacritty](terminal/macos-modern/macos-modern-dark-civic/alacritty.toml) · [WezTerm](terminal/macos-modern/macos-modern-dark-civic/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install macos-modern-dark-civic --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>macOS Modern Light</b> · <code>macos-modern-light</code> · light</summary>

<br>

Xcode's default light colors on macOS's light gray.

<p align="center">
  <img src="previews/macos-modern/macos-modern-light-desktop.svg" alt="macOS Modern Light Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/macos-modern/macos-modern-light-terminal.svg" alt="macOS Modern Light Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/macos-modern/macos-modern-light/windows-terminal.json) · [iTerm2](terminal/macos-modern/macos-modern-light/iterm2.itermcolors) · [Ghostty](terminal/macos-modern/macos-modern-light/ghostty) · [kitty](terminal/macos-modern/macos-modern-light/kitty.conf) · [Alacritty](terminal/macos-modern/macos-modern-light/alacritty.toml) · [WezTerm](terminal/macos-modern/macos-modern-light/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install macos-modern-light --marketplace Skynettheone/claude-themes
```

</details>

### Aura

A dark, purple-tinted theme with soft neon accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Aura Dark | `aura-dark` | Dark |
| Aura Soft Dark | `aura-soft-dark` | Dark |

<details>
<summary><b>Aura Dark</b> · <code>aura-dark</code> · dark</summary>

<br>

Near-black with purple and mint accents.

<p align="center">
  <img src="previews/aura/aura-dark-desktop.svg" alt="Aura Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/aura/aura-dark-terminal.svg" alt="Aura Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/aura/aura-dark/windows-terminal.json) · [iTerm2](terminal/aura/aura-dark/iterm2.itermcolors) · [Ghostty](terminal/aura/aura-dark/ghostty) · [kitty](terminal/aura/aura-dark/kitty.conf) · [Alacritty](terminal/aura/aura-dark/alacritty.toml) · [WezTerm](terminal/aura/aura-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install aura-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Aura Soft Dark</b> · <code>aura-soft-dark</code> · dark</summary>

<br>

Aura on a softer, lighter dark.

<p align="center">
  <img src="previews/aura/aura-soft-dark-desktop.svg" alt="Aura Soft Dark Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/aura/aura-soft-dark-terminal.svg" alt="Aura Soft Dark Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/aura/aura-soft-dark/windows-terminal.json) · [iTerm2](terminal/aura/aura-soft-dark/iterm2.itermcolors) · [Ghostty](terminal/aura/aura-soft-dark/ghostty) · [kitty](terminal/aura/aura-soft-dark/kitty.conf) · [Alacritty](terminal/aura/aura-soft-dark/alacritty.toml) · [WezTerm](terminal/aura/aura-soft-dark/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install aura-soft-dark --marketplace Skynettheone/claude-themes
```

</details>

### Horizon

Warm, sunset-colored themes in dark and bright.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Horizon | `horizon` | Dark |
| Horizon Bright | `horizon-bright` | Light |

<details>
<summary><b>Horizon</b> · <code>horizon</code> · dark</summary>

<br>

Dusky purple-gray with warm sunset pinks.

<p align="center">
  <img src="previews/horizon/horizon-desktop.svg" alt="Horizon Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/horizon/horizon-terminal.svg" alt="Horizon Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/horizon/horizon/windows-terminal.json) · [iTerm2](terminal/horizon/horizon/iterm2.itermcolors) · [Ghostty](terminal/horizon/horizon/ghostty) · [kitty](terminal/horizon/horizon/kitty.conf) · [Alacritty](terminal/horizon/horizon/alacritty.toml) · [WezTerm](terminal/horizon/horizon/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install horizon --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Horizon Bright</b> · <code>horizon-bright</code> · light</summary>

<br>

The light, sunrise Horizon.

<p align="center">
  <img src="previews/horizon/horizon-bright-desktop.svg" alt="Horizon Bright Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/horizon/horizon-bright-terminal.svg" alt="Horizon Bright Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/horizon/horizon-bright/windows-terminal.json) · [iTerm2](terminal/horizon/horizon-bright/iterm2.itermcolors) · [Ghostty](terminal/horizon/horizon-bright/ghostty) · [kitty](terminal/horizon/horizon-bright/kitty.conf) · [Alacritty](terminal/horizon/horizon-bright/alacritty.toml) · [WezTerm](terminal/horizon/horizon-bright/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install horizon-bright --marketplace Skynettheone/claude-themes
```

</details>

### Moonlight

Moody blues and purples, inspired by Material Palenight.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Moonlight II | `moonlight-ii` | Dark |
| Moonlight | `moonlight` | Dark |

<details>
<summary><b>Moonlight II</b> · <code>moonlight-ii</code> · dark</summary>

<br>

The refreshed Moonlight: deep indigo with soft neon.

<p align="center">
  <img src="previews/moonlight/moonlight-ii-desktop.svg" alt="Moonlight II Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/moonlight/moonlight-ii-terminal.svg" alt="Moonlight II Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/moonlight/moonlight-ii/windows-terminal.json) · [iTerm2](terminal/moonlight/moonlight-ii/iterm2.itermcolors) · [Ghostty](terminal/moonlight/moonlight-ii/ghostty) · [kitty](terminal/moonlight/moonlight-ii/kitty.conf) · [Alacritty](terminal/moonlight/moonlight-ii/alacritty.toml) · [WezTerm](terminal/moonlight/moonlight-ii/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install moonlight-ii --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Moonlight</b> · <code>moonlight</code> · dark</summary>

<br>

The original Moonlight.

<p align="center">
  <img src="previews/moonlight/moonlight-desktop.svg" alt="Moonlight Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/moonlight/moonlight-terminal.svg" alt="Moonlight Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/moonlight/moonlight/windows-terminal.json) · [iTerm2](terminal/moonlight/moonlight/iterm2.itermcolors) · [Ghostty](terminal/moonlight/moonlight/ghostty) · [kitty](terminal/moonlight/moonlight/kitty.conf) · [Alacritty](terminal/moonlight/moonlight/alacritty.toml) · [WezTerm](terminal/moonlight/moonlight/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install moonlight --marketplace Skynettheone/claude-themes
```

</details>

### Vue Theme

Dark themes in the colors of Vue.js.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Vue Theme | `vue-theme` | Dark |
| Vue Theme High Contrast | `vue-theme-high-contrast` | Dark, high contrast |

<details>
<summary><b>Vue Theme</b> · <code>vue-theme</code> · dark</summary>

<br>

Vue's green on a deep blue-gray.

<p align="center">
  <img src="previews/vue/vue-theme-desktop.svg" alt="Vue Theme Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vue/vue-theme-terminal.svg" alt="Vue Theme Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vue/vue-theme/windows-terminal.json) · [iTerm2](terminal/vue/vue-theme/iterm2.itermcolors) · [Ghostty](terminal/vue/vue-theme/ghostty) · [kitty](terminal/vue/vue-theme/kitty.conf) · [Alacritty](terminal/vue/vue-theme/alacritty.toml) · [WezTerm](terminal/vue/vue-theme/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vue-theme --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>Vue Theme High Contrast</b> · <code>vue-theme-high-contrast</code> · dark, high contrast</summary>

<br>

The high-contrast Vue Theme.

<p align="center">
  <img src="previews/vue/vue-theme-high-contrast-desktop.svg" alt="Vue Theme High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vue/vue-theme-high-contrast-terminal.svg" alt="Vue Theme High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vue/vue-theme-high-contrast/windows-terminal.json) · [iTerm2](terminal/vue/vue-theme-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/vue/vue-theme-high-contrast/ghostty) · [kitty](terminal/vue/vue-theme-high-contrast/kitty.conf) · [Alacritty](terminal/vue/vue-theme-high-contrast/alacritty.toml) · [WezTerm](terminal/vue/vue-theme-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vue-theme-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

### LaserWave

Retro, Miami-inspired neon.

| Theme | Plugin | Mode |
| --- | --- | --- |
| LaserWave | `laserwave` | Dark |
| LaserWave High Contrast | `laserwave-high-contrast` | Dark |

<details>
<summary><b>LaserWave</b> · <code>laserwave</code> · dark</summary>

<br>

Purple dusk with neon pink and cyan.

<p align="center">
  <img src="previews/laserwave/laserwave-desktop.svg" alt="LaserWave Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/laserwave/laserwave-terminal.svg" alt="LaserWave Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/laserwave/laserwave/windows-terminal.json) · [iTerm2](terminal/laserwave/laserwave/iterm2.itermcolors) · [Ghostty](terminal/laserwave/laserwave/ghostty) · [kitty](terminal/laserwave/laserwave/kitty.conf) · [Alacritty](terminal/laserwave/laserwave/alacritty.toml) · [WezTerm](terminal/laserwave/laserwave/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install laserwave --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>LaserWave High Contrast</b> · <code>laserwave-high-contrast</code> · dark</summary>

<br>

LaserWave with stronger contrast.

<p align="center">
  <img src="previews/laserwave/laserwave-high-contrast-desktop.svg" alt="LaserWave High Contrast Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/laserwave/laserwave-high-contrast-terminal.svg" alt="LaserWave High Contrast Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/laserwave/laserwave-high-contrast/windows-terminal.json) · [iTerm2](terminal/laserwave/laserwave-high-contrast/iterm2.itermcolors) · [Ghostty](terminal/laserwave/laserwave-high-contrast/ghostty) · [kitty](terminal/laserwave/laserwave-high-contrast/kitty.conf) · [Alacritty](terminal/laserwave/laserwave-high-contrast/alacritty.toml) · [WezTerm](terminal/laserwave/laserwave-high-contrast/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install laserwave-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

### Monokai Night

Monokai's vivid colors on a deep, true dark.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Monokai Night | `monokai-night` | Dark |

<details>
<summary><b>Monokai Night</b> · <code>monokai-night</code> · dark</summary>

<br>

Monokai's accents on a near-black base.

<p align="center">
  <img src="previews/monokai-night/monokai-night-desktop.svg" alt="Monokai Night Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/monokai-night/monokai-night-terminal.svg" alt="Monokai Night Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/monokai-night/monokai-night/windows-terminal.json) · [iTerm2](terminal/monokai-night/monokai-night/iterm2.itermcolors) · [Ghostty](terminal/monokai-night/monokai-night/ghostty) · [kitty](terminal/monokai-night/monokai-night/kitty.conf) · [Alacritty](terminal/monokai-night/monokai-night/alacritty.toml) · [WezTerm](terminal/monokai-night/monokai-night/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install monokai-night --marketplace Skynettheone/claude-themes
```

</details>

### Vesper

Peppermint and orange on black: a minimal theme.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Vesper | `vesper` | Dark |

<details>
<summary><b>Vesper</b> · <code>vesper</code> · dark</summary>

<br>

Black with peppermint and warm orange.

<p align="center">
  <img src="previews/vesper/vesper-desktop.svg" alt="Vesper Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/vesper/vesper-terminal.svg" alt="Vesper Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/vesper/vesper/windows-terminal.json) · [iTerm2](terminal/vesper/vesper/iterm2.itermcolors) · [Ghostty](terminal/vesper/vesper/ghostty) · [kitty](terminal/vesper/vesper/kitty.conf) · [Alacritty](terminal/vesper/vesper/alacritty.toml) · [WezTerm](terminal/vesper/vesper/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install vesper --marketplace Skynettheone/claude-themes
```

</details>

### Dracula At Night

Dracula's colors on a darker night.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Dracula At Night | `dracula-at-night` | Dark |

<details>
<summary><b>Dracula At Night</b> · <code>dracula-at-night</code> · dark</summary>

<br>

Dracula's accents on a deeper, darker base.

<p align="center">
  <img src="previews/dracula-at-night/dracula-at-night-desktop.svg" alt="Dracula At Night Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/dracula-at-night/dracula-at-night-terminal.svg" alt="Dracula At Night Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/dracula-at-night/dracula-at-night/windows-terminal.json) · [iTerm2](terminal/dracula-at-night/dracula-at-night/iterm2.itermcolors) · [Ghostty](terminal/dracula-at-night/dracula-at-night/ghostty) · [kitty](terminal/dracula-at-night/dracula-at-night/kitty.conf) · [Alacritty](terminal/dracula-at-night/dracula-at-night/alacritty.toml) · [WezTerm](terminal/dracula-at-night/dracula-at-night/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install dracula-at-night --marketplace Skynettheone/claude-themes
```

</details>

### Atom Material

Atom's Material theme, ported to VS Code.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Atom Material | `atom-material` | Dark |

<details>
<summary><b>Atom Material</b> · <code>atom-material</code> · dark</summary>

<br>

Material blue-gray with bright accents.

<p align="center">
  <img src="previews/atom-material/atom-material-desktop.svg" alt="Atom Material Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/atom-material/atom-material-terminal.svg" alt="Atom Material Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/atom-material/atom-material/windows-terminal.json) · [iTerm2](terminal/atom-material/atom-material/iterm2.itermcolors) · [Ghostty](terminal/atom-material/atom-material/ghostty) · [kitty](terminal/atom-material/atom-material/kitty.conf) · [Alacritty](terminal/atom-material/atom-material/alacritty.toml) · [WezTerm](terminal/atom-material/atom-material/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install atom-material --marketplace Skynettheone/claude-themes
```

</details>

### Halcyon

A minimal, dark blue theme by Brittany Chiang.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Halcyon | `halcyon` | Dark |

<details>
<summary><b>Halcyon</b> · <code>halcyon</code> · dark</summary>

<br>

Deep slate blue with soft pastel accents.

<p align="center">
  <img src="previews/halcyon/halcyon-desktop.svg" alt="Halcyon Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/halcyon/halcyon-terminal.svg" alt="Halcyon Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/halcyon/halcyon/windows-terminal.json) · [iTerm2](terminal/halcyon/halcyon/iterm2.itermcolors) · [Ghostty](terminal/halcyon/halcyon/ghostty) · [kitty](terminal/halcyon/halcyon/kitty.conf) · [Alacritty](terminal/halcyon/halcyon/alacritty.toml) · [WezTerm](terminal/halcyon/halcyon/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install halcyon --marketplace Skynettheone/claude-themes
```

</details>

### fairyfloss

A fluffy, pastel candy-floss theme.

| Theme | Plugin | Mode |
| --- | --- | --- |
| fairyfloss | `fairyfloss` | Dark |

<details>
<summary><b>fairyfloss</b> · <code>fairyfloss</code> · dark</summary>

<br>

Soft purple with pink, mint and lemon pastels.

<p align="center">
  <img src="previews/fairyfloss/fairyfloss-desktop.svg" alt="fairyfloss Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/fairyfloss/fairyfloss-terminal.svg" alt="fairyfloss Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/fairyfloss/fairyfloss/windows-terminal.json) · [iTerm2](terminal/fairyfloss/fairyfloss/iterm2.itermcolors) · [Ghostty](terminal/fairyfloss/fairyfloss/ghostty) · [kitty](terminal/fairyfloss/fairyfloss/kitty.conf) · [Alacritty](terminal/fairyfloss/fairyfloss/alacritty.toml) · [WezTerm](terminal/fairyfloss/fairyfloss/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install fairyfloss --marketplace Skynettheone/claude-themes
```

</details>

### Plastic

A simple, clean theme with plastic-bright accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Plastic | `plastic` | Dark |

<details>
<summary><b>Plastic</b> · <code>plastic</code> · dark</summary>

<br>

Dark gray with crisp, toy-bright accents.

<p align="center">
  <img src="previews/plastic/plastic-desktop.svg" alt="Plastic Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/plastic/plastic-terminal.svg" alt="Plastic Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/plastic/plastic/windows-terminal.json) · [iTerm2](terminal/plastic/plastic/iterm2.itermcolors) · [Ghostty](terminal/plastic/plastic/ghostty) · [kitty](terminal/plastic/plastic/kitty.conf) · [Alacritty](terminal/plastic/plastic/alacritty.toml) · [WezTerm](terminal/plastic/plastic/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install plastic --marketplace Skynettheone/claude-themes
```

</details>

### Radical

A dark theme with radical neon accents.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Radical | `radical` | Dark |

<details>
<summary><b>Radical</b> · <code>radical</code> · dark</summary>

<br>

Midnight purple with hot pink and electric teal.

<p align="center">
  <img src="previews/radical/radical-desktop.svg" alt="Radical Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/radical/radical-terminal.svg" alt="Radical Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/radical/radical/windows-terminal.json) · [iTerm2](terminal/radical/radical/iterm2.itermcolors) · [Ghostty](terminal/radical/radical/ghostty) · [kitty](terminal/radical/radical/kitty.conf) · [Alacritty](terminal/radical/radical/alacritty.toml) · [WezTerm](terminal/radical/radical/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install radical --marketplace Skynettheone/claude-themes
```

</details>

### Omni

Rocketseat's dark theme, made for long coding sessions.

| Theme | Plugin | Mode |
| --- | --- | --- |
| Omni | `omni` | Dark |

<details>
<summary><b>Omni</b> · <code>omni</code> · dark</summary>

<br>

Deep purple-gray with bright, friendly accents.

<p align="center">
  <img src="previews/omni/omni-desktop.svg" alt="Omni Claude Code theme in the Claude desktop app" width="880">
</p>

<p align="center">
  <img src="previews/omni/omni-terminal.svg" alt="Omni Claude Code theme in the terminal" width="880">
</p>

Matching terminal colors: [Windows Terminal](terminal/omni/omni/windows-terminal.json) · [iTerm2](terminal/omni/omni/iterm2.itermcolors) · [Ghostty](terminal/omni/omni/ghostty) · [kitty](terminal/omni/omni/kitty.conf) · [Alacritty](terminal/omni/omni/alacritty.toml) · [WezTerm](terminal/omni/omni/wezterm.toml)

Works in the Claude desktop app and the Claude Code terminal.

```bash
claude plugin install omni --marketplace Skynettheone/claude-themes
```

</details>

### Tinted Theming

Hundreds of base16 and base24 palettes from the Tinted Theming project, the standard palette format behind countless terminal and editor themes.

**337 themes** (240 dark, 97 light), each working in the Claude desktop app and the Claude Code terminal. [Browse all 337 themes in Tinted Theming](docs/tinted.md) with previews and terminal colors.

### More VS Code themes

Popular, permissively licensed VS Code themes from Open VSX, picked by downloads: real theme families, not bulk packs.

**442 themes** (330 dark, 112 light), each working in the Claude desktop app and the Claude Code terminal. [Browse all 442 themes in More VS Code themes](docs/community.md) with previews and terminal colors.
<!-- library:end -->

## Install a theme

Pick a color theme from the library and use its plugin name in place of `<theme>`. For a
creator's theme, follow the steps on its page in the [creators' gallery](https://claude-themes.skynettheone.me/creators/).

<details open>
<summary><b>Claude desktop app</b></summary>

<br>

1. Click **+** next to the prompt box, then **Plugins**.
2. Choose **Add marketplace** and enter `Skynettheone/claude-themes`.
3. Choose **Add plugin** and pick a theme.

</details>

<details>
<summary><b>Claude Code in a terminal</b></summary>

<br>

At the Claude Code prompt:

```
/plugin install <theme> --marketplace Skynettheone/claude-themes
```

From a shell:

```bash
claude plugin install <theme> --marketplace Skynettheone/claude-themes
```

Answer `y` to add the marketplace, then press Enter to install at the **user** scope so the
theme applies to every session. A theme installed this way also loads in the desktop app's
Code sessions.

</details>

In the desktop app, the theme is applied when a session starts. Open a new session to see
it, or run `/reload-plugins` in an open session.

## Use in the terminal

Almost every color theme also works in Claude Code in a terminal.

1. Install a theme as above, or every terminal theme at once:

   ```bash
   claude plugin install terminal-themes --marketplace Skynettheone/claude-themes
   ```

2. In Claude Code, run `/reload-plugins` (or start a new session), then open `/theme` and
   pick the theme. Your choice is saved for later sessions.
3. **Set your terminal app to the theme's matching colors.** A Claude Code theme colors
   Claude Code's accent, diffs, status, borders and messages, while the window's background
   and main text belong to your terminal app. Open the theme in the
   [library](#browse-the-library) and use its matching color scheme for Windows Terminal,
   iTerm2, Ghostty, kitty, Alacritty or WezTerm.

Each terminal theme uses only [Claude Code's documented color
tokens](https://code.claude.com/docs/en/terminal-config), and every color is checked against
the theme's background: text at 4.5:1 or better, accents and muted text at 3:1. Needs Claude
Code v2.1.118 or later.

## Switch or remove a theme

In the desktop app, use one theme at a time: each theme sets the whole look, and the last
one loaded wins. To switch, remove the current theme and install another. In a terminal,
switch any time in `/theme`.

```bash
claude plugin uninstall <theme>
```

New sessions then go back to the app's own colors.

To get a newer version of an installed theme:

```bash
claude plugin marketplace update claude-themes-library
claude plugin update <theme>
```

## Where themes show

This is about the color library. Animated scenes only show in the Claude desktop app.

| Surface | Themes |
| --- | --- |
| Claude desktop app | Yes |
| Claude Code in a terminal | Yes, in the `/theme` picker, with matching terminal app colors |
| Editor extensions (VS Code, JetBrains) | No, the editor keeps its own colors |

Permission prompts always keep the app's own look.

## FAQ

<details>
<summary><b>How do I get an animated background in Claude Code?</b></summary>

<br>

Pick a theme in the [creators' gallery](https://claude-themes.skynettheone.me/creators/), run its install command and
start a new local session in the Code tab of the Claude desktop app. The terminal doesn't
draw backdrops.

</details>

<details>
<summary><b>How do I change the theme of the Claude desktop app?</b></summary>

<br>

Install a theme plugin from this library: in the desktop app, click **+** next to the
prompt box, then **Plugins**, add the `Skynettheone/claude-themes` marketplace and add a
theme. Open a new session to see it.

</details>

<details>
<summary><b>How do I use a custom theme in the Claude Code terminal?</b></summary>

<br>

Install any theme from this library, or the `terminal-themes` pack with all of them, then
run `/reload-plugins` and pick the theme in `/theme`. Set your terminal app to the theme's
matching color scheme so the background matches too.

</details>

<details>
<summary><b>Why doesn't the terminal background change?</b></summary>

<br>

Claude Code themes color Claude Code itself: its accent, diffs, status, borders and
messages. The window's background and main text belong to your terminal app, so each theme
comes with a matching color scheme for Windows Terminal, iTerm2, Ghostty, kitty, Alacritty
and WezTerm.

</details>

<details>
<summary><b>Which popular editor themes are available for Claude?</b></summary>

<br>

Catppuccin (Mocha, Macchiato, Frappé, Latte), Tokyo Night, Dracula, One Dark Pro, Atom One,
GitHub, Kanagawa, Poimandres, Ayu, Night Owl, Gruvbox, Gruvbox Material, Nord, Rosé Pine,
Everforest, Sonokai, Noctis, Vitesse, Vesper, Aura, Horizon, Moonlight, Palenight,
SynthWave '84, LaserWave, Shades of Purple, Cobalt2, Cobalt Next, Winter is Coming,
One Monokai, Monokai Night, Andromeda, Houston, Halcyon, Dracula At Night, Atom Material,
Vue Theme, Slack, macOS Modern, fairyfloss, Plastic, Radical, Omni, Darcula, Min,
VS Code's own themes such as Dark Modern, Monokai and Solarized, and hundreds of base16 and
base24 palettes from Tinted Theming, such as Kanagawa Dragon, Tokyo Night Moon, Nord Light,
Material, Nightfox, Atelier, Ashes and Brewer, plus hundreds more popular VS Code themes such
as Gitpod, Mayukai, Night Coder, the JetBrains and WebStorm ports, One Dark Modern, Nebula
Aura, Ravenwood and the Lynx themes. See
[Browse the library](#browse-the-library) for every theme.

</details>

<details>
<summary><b>Do the themes look the same as in VS Code?</b></summary>

<br>

They use each VS Code theme's own colors. Dark themes are layered the way VS Code draws
them: the darkest color for the sidebar and window chrome, the editor color for the chat,
and the widget color for menus and popovers. Where a theme's muted text is too faint for
the app to accept, it is brightened just enough to be readable.

</details>

<details>
<summary><b>Are there high-contrast or colorblind-friendly themes?</b></summary>

<br>

Yes. High-contrast themes, such as `github-dark-high-contrast` and
`vscode-dark-high-contrast`, also ask the app for stronger borders and focus rings. The
colorblind themes (`github-dark-colorblind`, `github-light-colorblind`) use blue and orange
instead of green and red.

</details>

<details>
<summary><b>Do the themes change code highlighting?</b></summary>

<br>

Yes. Each theme picks a matching code highlighting theme where the app offers one, and the
app colors code from the theme's accent and status colors.

</details>

<details>
<summary><b>Can I install more than one theme?</b></summary>

<br>

You can, but only one shows: each theme sets the whole look, and the last one loaded wins.
Uninstall the current theme before you install another.

</details>

<details>
<summary><b>Do themes work in the terminal or in VS Code?</b></summary>

<br>

In the terminal, yes: every theme appears in Claude Code's `/theme` picker, including when
Claude Code runs in VS Code's or JetBrains' integrated terminal. The Claude Code editor
extension panels keep their own colors.

</details>

<details>
<summary><b>Are the themes free? Do they collect data?</b></summary>

<br>

The color themes in this library are free and open source under the MIT license. They only
set colors when a session starts: they read nothing, send nothing and need no account.

Themes in the creators' gallery are made by other people, under their own licenses, and some
can do more. Each one's page shows what its code can access.

</details>

## Add a theme

**Made your own theme?** Add it to the [creators' gallery](https://claude-themes.skynettheone.me/creators/)
with one small file and a pull request. It stays in your repository, and we show it with your
name and send people to you. See [Add your theme](CONTRIBUTING.md#add-your-theme).

**Want a VS Code palette in the color library?** [Send us its link](https://github.com/Skynettheone/claude-themes/issues/new?template=color-theme.yml).
[CONTRIBUTING.md](CONTRIBUTING.md#request-a-color-theme) explains which palettes can be added
and how each theme is made.

## License

The color library and the website are under the [MIT license](LICENSE). Palettes belong to
their original authors, and creators' themes and pictures to their creators. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for credits. Claude Themes is a community
project, not affiliated with Anthropic.
