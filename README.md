<h1 align="center">Claude Themes</h1>
<p align="center"><b>Claude Code themes for the terminal, the desktop app and mobile.</b><br><!-- count -->466<!-- /count --> color themes, from Catppuccin and Dracula to Tokyo Night and GitHub Dark, each installed with one command.</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/version-0.6.0-blue" alt="Version 0.6.0">
  <img src="https://img.shields.io/badge/themes-466-238636" alt="466 themes">
  <img src="https://img.shields.io/badge/Claude_Code-plugin_marketplace-d97757" alt="Claude Code plugin marketplace">
</p>
<p align="center"><a href="#browse-the-library">Browse</a> · <a href="#install-a-theme">Install</a> · <a href="#use-in-the-terminal">Terminal</a> · <a href="#switch-or-remove-a-theme">Switch or remove</a> · <a href="#faq">FAQ</a> · <a href="CONTRIBUTING.md">Add a theme</a></p>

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

## About

**Claude Themes** is an open-source collection of **Claude Code themes**:
<!-- count -->466<!-- /count --> color themes for the **Claude Code terminal**, the
**Claude desktop app** and the **Claude mobile apps**, including Catppuccin, Tokyo Night,
Dracula, One Dark Pro, GitHub, Kanagawa, Poimandres, Gruvbox, Nord, Rosé Pine, Vesper and
hundreds of base16 and base24 palettes from Tinted Theming. Each theme is a small
**Claude Code plugin** that works in both places:

- **Desktop and mobile:** it recolors the whole app, including the sidebar, chat, menus,
  text, accent and status colors, git badges and **code syntax highlighting**. Dark themes
  are layered the way VS Code draws them, with darker chrome around the chat.
- **Terminal:** it adds the theme to Claude Code's `/theme` picker, coloring the accent,
  diffs, status, borders and messages, and comes with a **matching color scheme** for
  Windows Terminal, iTerm2, Ghostty, kitty, Alacritty and WezTerm.

There are dark, light, high-contrast and colorblind-friendly themes, and every theme is
free under the MIT license.

## Contents

- [Quick start](#quick-start)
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
Themes are grouped into families. Open a family's theme to see it in the app and copy its install command.

| Family | Themes | Dark | Light | Follows system |
| --- | :---: | :---: | :---: | :---: |
| [GitHub](#github) | 10 | 5 | 4 | 1 |
| [Catppuccin](#catppuccin) | 4 | 3 | 1 |  |
| [Tokyo Night](#tokyo-night) | 3 | 2 | 1 |  |
| [Dracula](#dracula) | 2 | 2 | 0 |  |
| [One Dark Pro](#one-dark-pro) | 5 | 5 | 0 |  |
| [Atom One](#atom-one) | 2 | 1 | 1 |  |
| [Ayu](#ayu) | 3 | 2 | 1 |  |
| [Night Owl](#night-owl) | 2 | 1 | 1 |  |
| [Winter is Coming](#winter-is-coming) | 3 | 2 | 1 |  |
| [SynthWave '84](#synthwave-84) | 1 | 1 | 0 |  |
| [Shades of Purple](#shades-of-purple) | 2 | 2 | 0 |  |
| [Cobalt2](#cobalt2) | 1 | 1 | 0 |  |
| [Nord](#nord) | 1 | 1 | 0 |  |
| [Gruvbox](#gruvbox) | 6 | 3 | 3 |  |
| [Rosé Pine](#rosé-pine) | 3 | 2 | 1 |  |
| [Everforest](#everforest) | 2 | 1 | 1 |  |
| [Noctis](#noctis) | 11 | 8 | 3 |  |
| [Vitesse](#vitesse) | 5 | 3 | 2 |  |
| [Palenight](#palenight) | 2 | 2 | 0 |  |
| [One Monokai](#one-monokai) | 1 | 1 | 0 |  |
| [Andromeda](#andromeda) | 1 | 1 | 0 |  |
| [Houston](#houston) | 1 | 1 | 0 |  |
| [Darcula](#darcula) | 1 | 1 | 0 |  |
| [Min](#min) | 2 | 1 | 1 |  |
| [VS Code](#vs-code) | 13 | 8 | 5 |  |
| [Kanagawa](#kanagawa) | 1 | 1 | 0 |  |
| [Poimandres](#poimandres) | 2 | 2 | 0 |  |
| [Sonokai](#sonokai) | 6 | 6 | 0 |  |
| [Gruvbox Material](#gruvbox-material) | 2 | 1 | 1 |  |
| [Slack](#slack) | 6 | 2 | 4 |  |
| [Cobalt Next](#cobalt-next) | 3 | 3 | 0 |  |
| [macOS Modern](#macos-modern) | 3 | 2 | 1 |  |
| [Aura](#aura) | 2 | 2 | 0 |  |
| [Horizon](#horizon) | 2 | 1 | 1 |  |
| [Moonlight](#moonlight) | 2 | 2 | 0 |  |
| [Vue Theme](#vue-theme) | 2 | 2 | 0 |  |
| [LaserWave](#laserwave) | 2 | 2 | 0 |  |
| [Monokai Night](#monokai-night) | 1 | 1 | 0 |  |
| [Vesper](#vesper) | 1 | 1 | 0 |  |
| [Dracula At Night](#dracula-at-night) | 1 | 1 | 0 |  |
| [Atom Material](#atom-material) | 1 | 1 | 0 |  |
| [Halcyon](#halcyon) | 1 | 1 | 0 |  |
| [fairyfloss](#fairyfloss) | 1 | 1 | 0 |  |
| [Plastic](#plastic) | 1 | 1 | 0 |  |
| [Radical](#radical) | 1 | 1 | 0 |  |
| [Omni](#omni) | 1 | 1 | 0 |  |
| [Tinted Theming](#tinted-theming) | 337 | 240 | 97 |  |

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

Works in the Claude desktop and mobile apps.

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

Every theme here works in the Claude desktop app and the Claude Code terminal. Install one with `claude plugin install <plugin> --marketplace Skynettheone/claude-themes`.

<details>
<summary><b>All 337 Tinted Theming themes</b></summary>

| Theme | Plugin | Mode | Previews | Terminal colors |
| --- | --- | --- | --- | --- |
| 0x96f | `0x96f` | Dark | [desktop](previews/tinted/0x96f-desktop.svg) · [terminal](previews/tinted/0x96f-terminal.svg) | [Windows Terminal](terminal/tinted/0x96f/windows-terminal.json) · [iTerm2](terminal/tinted/0x96f/iterm2.itermcolors) · [Ghostty](terminal/tinted/0x96f/ghostty) · [kitty](terminal/tinted/0x96f/kitty.conf) · [Alacritty](terminal/tinted/0x96f/alacritty.toml) · [WezTerm](terminal/tinted/0x96f/wezterm.toml) |
| 3024 Night | `3024-night` | Dark | [desktop](previews/tinted/3024-night-desktop.svg) · [terminal](previews/tinted/3024-night-terminal.svg) | [Windows Terminal](terminal/tinted/3024-night/windows-terminal.json) · [iTerm2](terminal/tinted/3024-night/iterm2.itermcolors) · [Ghostty](terminal/tinted/3024-night/ghostty) · [kitty](terminal/tinted/3024-night/kitty.conf) · [Alacritty](terminal/tinted/3024-night/alacritty.toml) · [WezTerm](terminal/tinted/3024-night/wezterm.toml) |
| Abyssal | `abyssal` | Dark | [desktop](previews/tinted/abyssal-desktop.svg) · [terminal](previews/tinted/abyssal-terminal.svg) | [Windows Terminal](terminal/tinted/abyssal/windows-terminal.json) · [iTerm2](terminal/tinted/abyssal/iterm2.itermcolors) · [Ghostty](terminal/tinted/abyssal/ghostty) · [kitty](terminal/tinted/abyssal/kitty.conf) · [Alacritty](terminal/tinted/abyssal/alacritty.toml) · [WezTerm](terminal/tinted/abyssal/wezterm.toml) |
| Adventure Time | `adventure-time` | Dark | [desktop](previews/tinted/adventure-time-desktop.svg) · [terminal](previews/tinted/adventure-time-terminal.svg) | [Windows Terminal](terminal/tinted/adventure-time/windows-terminal.json) · [iTerm2](terminal/tinted/adventure-time/iterm2.itermcolors) · [Ghostty](terminal/tinted/adventure-time/ghostty) · [kitty](terminal/tinted/adventure-time/kitty.conf) · [Alacritty](terminal/tinted/adventure-time/alacritty.toml) · [WezTerm](terminal/tinted/adventure-time/wezterm.toml) |
| Alucard | `alucard` | Light | [desktop](previews/tinted/alucard-desktop.svg) · [terminal](previews/tinted/alucard-terminal.svg) | [Windows Terminal](terminal/tinted/alucard/windows-terminal.json) · [iTerm2](terminal/tinted/alucard/iterm2.itermcolors) · [Ghostty](terminal/tinted/alucard/ghostty) · [kitty](terminal/tinted/alucard/kitty.conf) · [Alacritty](terminal/tinted/alucard/alacritty.toml) · [WezTerm](terminal/tinted/alucard/wezterm.toml) |
| Apathy | `apathy` | Dark | [desktop](previews/tinted/apathy-desktop.svg) · [terminal](previews/tinted/apathy-terminal.svg) | [Windows Terminal](terminal/tinted/apathy/windows-terminal.json) · [iTerm2](terminal/tinted/apathy/iterm2.itermcolors) · [Ghostty](terminal/tinted/apathy/ghostty) · [kitty](terminal/tinted/apathy/kitty.conf) · [Alacritty](terminal/tinted/apathy/alacritty.toml) · [WezTerm](terminal/tinted/apathy/wezterm.toml) |
| Apprentice | `apprentice` | Dark | [desktop](previews/tinted/apprentice-desktop.svg) · [terminal](previews/tinted/apprentice-terminal.svg) | [Windows Terminal](terminal/tinted/apprentice/windows-terminal.json) · [iTerm2](terminal/tinted/apprentice/iterm2.itermcolors) · [Ghostty](terminal/tinted/apprentice/ghostty) · [kitty](terminal/tinted/apprentice/kitty.conf) · [Alacritty](terminal/tinted/apprentice/alacritty.toml) · [WezTerm](terminal/tinted/apprentice/wezterm.toml) |
| Argonaut | `argonaut` | Dark | [desktop](previews/tinted/argonaut-desktop.svg) · [terminal](previews/tinted/argonaut-terminal.svg) | [Windows Terminal](terminal/tinted/argonaut/windows-terminal.json) · [iTerm2](terminal/tinted/argonaut/iterm2.itermcolors) · [Ghostty](terminal/tinted/argonaut/ghostty) · [kitty](terminal/tinted/argonaut/kitty.conf) · [Alacritty](terminal/tinted/argonaut/alacritty.toml) · [WezTerm](terminal/tinted/argonaut/wezterm.toml) |
| Arroz con Dulce | `arroz-con-dulce` | Light | [desktop](previews/tinted/arroz-con-dulce-desktop.svg) · [terminal](previews/tinted/arroz-con-dulce-terminal.svg) | [Windows Terminal](terminal/tinted/arroz-con-dulce/windows-terminal.json) · [iTerm2](terminal/tinted/arroz-con-dulce/iterm2.itermcolors) · [Ghostty](terminal/tinted/arroz-con-dulce/ghostty) · [kitty](terminal/tinted/arroz-con-dulce/kitty.conf) · [Alacritty](terminal/tinted/arroz-con-dulce/alacritty.toml) · [WezTerm](terminal/tinted/arroz-con-dulce/wezterm.toml) |
| Arroz con Dulce Dark | `arroz-con-dulce-dark` | Dark | [desktop](previews/tinted/arroz-con-dulce-dark-desktop.svg) · [terminal](previews/tinted/arroz-con-dulce-dark-terminal.svg) | [Windows Terminal](terminal/tinted/arroz-con-dulce-dark/windows-terminal.json) · [iTerm2](terminal/tinted/arroz-con-dulce-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/arroz-con-dulce-dark/ghostty) · [kitty](terminal/tinted/arroz-con-dulce-dark/kitty.conf) · [Alacritty](terminal/tinted/arroz-con-dulce-dark/alacritty.toml) · [WezTerm](terminal/tinted/arroz-con-dulce-dark/wezterm.toml) |
| Ascendancy | `ascendancy` | Dark | [desktop](previews/tinted/ascendancy-desktop.svg) · [terminal](previews/tinted/ascendancy-terminal.svg) | [Windows Terminal](terminal/tinted/ascendancy/windows-terminal.json) · [iTerm2](terminal/tinted/ascendancy/iterm2.itermcolors) · [Ghostty](terminal/tinted/ascendancy/ghostty) · [kitty](terminal/tinted/ascendancy/kitty.conf) · [Alacritty](terminal/tinted/ascendancy/alacritty.toml) · [WezTerm](terminal/tinted/ascendancy/wezterm.toml) |
| Ashes | `ashes` | Dark | [desktop](previews/tinted/ashes-desktop.svg) · [terminal](previews/tinted/ashes-terminal.svg) | [Windows Terminal](terminal/tinted/ashes/windows-terminal.json) · [iTerm2](terminal/tinted/ashes/iterm2.itermcolors) · [Ghostty](terminal/tinted/ashes/ghostty) · [kitty](terminal/tinted/ashes/kitty.conf) · [Alacritty](terminal/tinted/ashes/alacritty.toml) · [WezTerm](terminal/tinted/ashes/wezterm.toml) |
| Aftertaerm | `ataerm` | Dark | [desktop](previews/tinted/ataerm-desktop.svg) · [terminal](previews/tinted/ataerm-terminal.svg) | [Windows Terminal](terminal/tinted/ataerm/windows-terminal.json) · [iTerm2](terminal/tinted/ataerm/iterm2.itermcolors) · [Ghostty](terminal/tinted/ataerm/ghostty) · [kitty](terminal/tinted/ataerm/kitty.conf) · [Alacritty](terminal/tinted/ataerm/alacritty.toml) · [WezTerm](terminal/tinted/ataerm/wezterm.toml) |
| Atelier Cave Light | `atelier-cave-light` | Light | [desktop](previews/tinted/atelier-cave-light-desktop.svg) · [terminal](previews/tinted/atelier-cave-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-cave-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-cave-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-cave-light/ghostty) · [kitty](terminal/tinted/atelier-cave-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-cave-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-cave-light/wezterm.toml) |
| Atelier Dune | `atelier-dune` | Dark | [desktop](previews/tinted/atelier-dune-desktop.svg) · [terminal](previews/tinted/atelier-dune-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-dune/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-dune/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-dune/ghostty) · [kitty](terminal/tinted/atelier-dune/kitty.conf) · [Alacritty](terminal/tinted/atelier-dune/alacritty.toml) · [WezTerm](terminal/tinted/atelier-dune/wezterm.toml) |
| Atelier Dune Light | `atelier-dune-light` | Light | [desktop](previews/tinted/atelier-dune-light-desktop.svg) · [terminal](previews/tinted/atelier-dune-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-dune-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-dune-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-dune-light/ghostty) · [kitty](terminal/tinted/atelier-dune-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-dune-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-dune-light/wezterm.toml) |
| Atelier Estuary Light | `atelier-estuary-light` | Light | [desktop](previews/tinted/atelier-estuary-light-desktop.svg) · [terminal](previews/tinted/atelier-estuary-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-estuary-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-estuary-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-estuary-light/ghostty) · [kitty](terminal/tinted/atelier-estuary-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-estuary-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-estuary-light/wezterm.toml) |
| Atelier Forest | `atelier-forest` | Dark | [desktop](previews/tinted/atelier-forest-desktop.svg) · [terminal](previews/tinted/atelier-forest-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-forest/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-forest/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-forest/ghostty) · [kitty](terminal/tinted/atelier-forest/kitty.conf) · [Alacritty](terminal/tinted/atelier-forest/alacritty.toml) · [WezTerm](terminal/tinted/atelier-forest/wezterm.toml) |
| Atelier Forest Light | `atelier-forest-light` | Light | [desktop](previews/tinted/atelier-forest-light-desktop.svg) · [terminal](previews/tinted/atelier-forest-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-forest-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-forest-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-forest-light/ghostty) · [kitty](terminal/tinted/atelier-forest-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-forest-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-forest-light/wezterm.toml) |
| Atelier Heath | `atelier-heath` | Dark | [desktop](previews/tinted/atelier-heath-desktop.svg) · [terminal](previews/tinted/atelier-heath-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-heath/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-heath/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-heath/ghostty) · [kitty](terminal/tinted/atelier-heath/kitty.conf) · [Alacritty](terminal/tinted/atelier-heath/alacritty.toml) · [WezTerm](terminal/tinted/atelier-heath/wezterm.toml) |
| Atelier Heath Light | `atelier-heath-light` | Light | [desktop](previews/tinted/atelier-heath-light-desktop.svg) · [terminal](previews/tinted/atelier-heath-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-heath-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-heath-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-heath-light/ghostty) · [kitty](terminal/tinted/atelier-heath-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-heath-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-heath-light/wezterm.toml) |
| Atelier Lakeside Light | `atelier-lakeside-light` | Light | [desktop](previews/tinted/atelier-lakeside-light-desktop.svg) · [terminal](previews/tinted/atelier-lakeside-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-lakeside-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-lakeside-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-lakeside-light/ghostty) · [kitty](terminal/tinted/atelier-lakeside-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-lakeside-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-lakeside-light/wezterm.toml) |
| Atelier Plateau Light | `atelier-plateau-light` | Light | [desktop](previews/tinted/atelier-plateau-light-desktop.svg) · [terminal](previews/tinted/atelier-plateau-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-plateau-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-plateau-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-plateau-light/ghostty) · [kitty](terminal/tinted/atelier-plateau-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-plateau-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-plateau-light/wezterm.toml) |
| Atelier Savanna Light | `atelier-savanna-light` | Light | [desktop](previews/tinted/atelier-savanna-light-desktop.svg) · [terminal](previews/tinted/atelier-savanna-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-savanna-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-savanna-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-savanna-light/ghostty) · [kitty](terminal/tinted/atelier-savanna-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-savanna-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-savanna-light/wezterm.toml) |
| Atelier Seaside Light | `atelier-seaside-light` | Light | [desktop](previews/tinted/atelier-seaside-light-desktop.svg) · [terminal](previews/tinted/atelier-seaside-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-seaside-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-seaside-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-seaside-light/ghostty) · [kitty](terminal/tinted/atelier-seaside-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-seaside-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-seaside-light/wezterm.toml) |
| Atelier Sulphurpool Light | `atelier-sulphurpool-light` | Light | [desktop](previews/tinted/atelier-sulphurpool-light-desktop.svg) · [terminal](previews/tinted/atelier-sulphurpool-light-terminal.svg) | [Windows Terminal](terminal/tinted/atelier-sulphurpool-light/windows-terminal.json) · [iTerm2](terminal/tinted/atelier-sulphurpool-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/atelier-sulphurpool-light/ghostty) · [kitty](terminal/tinted/atelier-sulphurpool-light/kitty.conf) · [Alacritty](terminal/tinted/atelier-sulphurpool-light/alacritty.toml) · [WezTerm](terminal/tinted/atelier-sulphurpool-light/wezterm.toml) |
| Aztec | `aztec` | Dark | [desktop](previews/tinted/aztec-desktop.svg) · [terminal](previews/tinted/aztec-terminal.svg) | [Windows Terminal](terminal/tinted/aztec/windows-terminal.json) · [iTerm2](terminal/tinted/aztec/iterm2.itermcolors) · [Ghostty](terminal/tinted/aztec/ghostty) · [kitty](terminal/tinted/aztec/kitty.conf) · [Alacritty](terminal/tinted/aztec/alacritty.toml) · [WezTerm](terminal/tinted/aztec/wezterm.toml) |
| Banana Blueberry | `banana-blueberry` | Dark | [desktop](previews/tinted/banana-blueberry-desktop.svg) · [terminal](previews/tinted/banana-blueberry-terminal.svg) | [Windows Terminal](terminal/tinted/banana-blueberry/windows-terminal.json) · [iTerm2](terminal/tinted/banana-blueberry/iterm2.itermcolors) · [Ghostty](terminal/tinted/banana-blueberry/ghostty) · [kitty](terminal/tinted/banana-blueberry/kitty.conf) · [Alacritty](terminal/tinted/banana-blueberry/alacritty.toml) · [WezTerm](terminal/tinted/banana-blueberry/wezterm.toml) |
| Batman | `batman` | Dark | [desktop](previews/tinted/batman-desktop.svg) · [terminal](previews/tinted/batman-terminal.svg) | [Windows Terminal](terminal/tinted/batman/windows-terminal.json) · [iTerm2](terminal/tinted/batman/iterm2.itermcolors) · [Ghostty](terminal/tinted/batman/ghostty) · [kitty](terminal/tinted/batman/kitty.conf) · [Alacritty](terminal/tinted/batman/alacritty.toml) · [WezTerm](terminal/tinted/batman/wezterm.toml) |
| Berlin | `berlin` | Dark | [desktop](previews/tinted/berlin-desktop.svg) · [terminal](previews/tinted/berlin-terminal.svg) | [Windows Terminal](terminal/tinted/berlin/windows-terminal.json) · [iTerm2](terminal/tinted/berlin/iterm2.itermcolors) · [Ghostty](terminal/tinted/berlin/ghostty) · [kitty](terminal/tinted/berlin/kitty.conf) · [Alacritty](terminal/tinted/berlin/alacritty.toml) · [WezTerm](terminal/tinted/berlin/wezterm.toml) |
| Birds Of Paradise | `birds-of-paradise` | Dark | [desktop](previews/tinted/birds-of-paradise-desktop.svg) · [terminal](previews/tinted/birds-of-paradise-terminal.svg) | [Windows Terminal](terminal/tinted/birds-of-paradise/windows-terminal.json) · [iTerm2](terminal/tinted/birds-of-paradise/iterm2.itermcolors) · [Ghostty](terminal/tinted/birds-of-paradise/ghostty) · [kitty](terminal/tinted/birds-of-paradise/kitty.conf) · [Alacritty](terminal/tinted/birds-of-paradise/alacritty.toml) · [WezTerm](terminal/tinted/birds-of-paradise/wezterm.toml) |
| Black Metal | `black-metal` | Dark | [desktop](previews/tinted/black-metal-desktop.svg) · [terminal](previews/tinted/black-metal-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal/ghostty) · [kitty](terminal/tinted/black-metal/kitty.conf) · [Alacritty](terminal/tinted/black-metal/alacritty.toml) · [WezTerm](terminal/tinted/black-metal/wezterm.toml) |
| Black Metal (Bathory) | `black-metal-bathory` | Dark | [desktop](previews/tinted/black-metal-bathory-desktop.svg) · [terminal](previews/tinted/black-metal-bathory-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-bathory/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-bathory/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-bathory/ghostty) · [kitty](terminal/tinted/black-metal-bathory/kitty.conf) · [Alacritty](terminal/tinted/black-metal-bathory/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-bathory/wezterm.toml) |
| Black Metal (Burzum) | `black-metal-burzum` | Dark | [desktop](previews/tinted/black-metal-burzum-desktop.svg) · [terminal](previews/tinted/black-metal-burzum-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-burzum/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-burzum/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-burzum/ghostty) · [kitty](terminal/tinted/black-metal-burzum/kitty.conf) · [Alacritty](terminal/tinted/black-metal-burzum/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-burzum/wezterm.toml) |
| Black Metal (Dark Funeral) | `black-metal-dark-funeral` | Dark | [desktop](previews/tinted/black-metal-dark-funeral-desktop.svg) · [terminal](previews/tinted/black-metal-dark-funeral-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-dark-funeral/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-dark-funeral/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-dark-funeral/ghostty) · [kitty](terminal/tinted/black-metal-dark-funeral/kitty.conf) · [Alacritty](terminal/tinted/black-metal-dark-funeral/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-dark-funeral/wezterm.toml) |
| Black Metal (Immortal) | `black-metal-immortal` | Dark | [desktop](previews/tinted/black-metal-immortal-desktop.svg) · [terminal](previews/tinted/black-metal-immortal-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-immortal/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-immortal/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-immortal/ghostty) · [kitty](terminal/tinted/black-metal-immortal/kitty.conf) · [Alacritty](terminal/tinted/black-metal-immortal/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-immortal/wezterm.toml) |
| Black Metal (Khold) | `black-metal-khold` | Dark | [desktop](previews/tinted/black-metal-khold-desktop.svg) · [terminal](previews/tinted/black-metal-khold-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-khold/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-khold/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-khold/ghostty) · [kitty](terminal/tinted/black-metal-khold/kitty.conf) · [Alacritty](terminal/tinted/black-metal-khold/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-khold/wezterm.toml) |
| Black Metal (Mayhem) | `black-metal-mayhem` | Dark | [desktop](previews/tinted/black-metal-mayhem-desktop.svg) · [terminal](previews/tinted/black-metal-mayhem-terminal.svg) | [Windows Terminal](terminal/tinted/black-metal-mayhem/windows-terminal.json) · [iTerm2](terminal/tinted/black-metal-mayhem/iterm2.itermcolors) · [Ghostty](terminal/tinted/black-metal-mayhem/ghostty) · [kitty](terminal/tinted/black-metal-mayhem/kitty.conf) · [Alacritty](terminal/tinted/black-metal-mayhem/alacritty.toml) · [WezTerm](terminal/tinted/black-metal-mayhem/wezterm.toml) |
| Blazer | `blazer` | Dark | [desktop](previews/tinted/blazer-desktop.svg) · [terminal](previews/tinted/blazer-terminal.svg) | [Windows Terminal](terminal/tinted/blazer/windows-terminal.json) · [iTerm2](terminal/tinted/blazer/iterm2.itermcolors) · [Ghostty](terminal/tinted/blazer/ghostty) · [kitty](terminal/tinted/blazer/kitty.conf) · [Alacritty](terminal/tinted/blazer/alacritty.toml) · [WezTerm](terminal/tinted/blazer/wezterm.toml) |
| Blue Matrix | `blue-matrix` | Dark | [desktop](previews/tinted/blue-matrix-desktop.svg) · [terminal](previews/tinted/blue-matrix-terminal.svg) | [Windows Terminal](terminal/tinted/blue-matrix/windows-terminal.json) · [iTerm2](terminal/tinted/blue-matrix/iterm2.itermcolors) · [Ghostty](terminal/tinted/blue-matrix/ghostty) · [kitty](terminal/tinted/blue-matrix/kitty.conf) · [Alacritty](terminal/tinted/blue-matrix/alacritty.toml) · [WezTerm](terminal/tinted/blue-matrix/wezterm.toml) |
| Blueish | `blueish` | Dark | [desktop](previews/tinted/blueish-desktop.svg) · [terminal](previews/tinted/blueish-terminal.svg) | [Windows Terminal](terminal/tinted/blueish/windows-terminal.json) · [iTerm2](terminal/tinted/blueish/iterm2.itermcolors) · [Ghostty](terminal/tinted/blueish/ghostty) · [kitty](terminal/tinted/blueish/kitty.conf) · [Alacritty](terminal/tinted/blueish/alacritty.toml) · [WezTerm](terminal/tinted/blueish/wezterm.toml) |
| Bluloco Light | `bluloco-light` | Light | [desktop](previews/tinted/bluloco-light-desktop.svg) · [terminal](previews/tinted/bluloco-light-terminal.svg) | [Windows Terminal](terminal/tinted/bluloco-light/windows-terminal.json) · [iTerm2](terminal/tinted/bluloco-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/bluloco-light/ghostty) · [kitty](terminal/tinted/bluloco-light/kitty.conf) · [Alacritty](terminal/tinted/bluloco-light/alacritty.toml) · [WezTerm](terminal/tinted/bluloco-light/wezterm.toml) |
| Bogota | `bogota` | Dark | [desktop](previews/tinted/bogota-desktop.svg) · [terminal](previews/tinted/bogota-terminal.svg) | [Windows Terminal](terminal/tinted/bogota/windows-terminal.json) · [iTerm2](terminal/tinted/bogota/iterm2.itermcolors) · [Ghostty](terminal/tinted/bogota/ghostty) · [kitty](terminal/tinted/bogota/kitty.conf) · [Alacritty](terminal/tinted/bogota/alacritty.toml) · [WezTerm](terminal/tinted/bogota/wezterm.toml) |
| boo-shnickle | `boo-shnickle-dark` | Dark | [desktop](previews/tinted/boo-shnickle-dark-desktop.svg) · [terminal](previews/tinted/boo-shnickle-dark-terminal.svg) | [Windows Terminal](terminal/tinted/boo-shnickle-dark/windows-terminal.json) · [iTerm2](terminal/tinted/boo-shnickle-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/boo-shnickle-dark/ghostty) · [kitty](terminal/tinted/boo-shnickle-dark/kitty.conf) · [Alacritty](terminal/tinted/boo-shnickle-dark/alacritty.toml) · [WezTerm](terminal/tinted/boo-shnickle-dark/wezterm.toml) |
| boo-shnickle-light | `boo-shnickle-light` | Light | [desktop](previews/tinted/boo-shnickle-light-desktop.svg) · [terminal](previews/tinted/boo-shnickle-light-terminal.svg) | [Windows Terminal](terminal/tinted/boo-shnickle-light/windows-terminal.json) · [iTerm2](terminal/tinted/boo-shnickle-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/boo-shnickle-light/ghostty) · [kitty](terminal/tinted/boo-shnickle-light/kitty.conf) · [Alacritty](terminal/tinted/boo-shnickle-light/alacritty.toml) · [WezTerm](terminal/tinted/boo-shnickle-light/wezterm.toml) |
| Borland | `borland` | Dark | [desktop](previews/tinted/borland-desktop.svg) · [terminal](previews/tinted/borland-terminal.svg) | [Windows Terminal](terminal/tinted/borland/windows-terminal.json) · [iTerm2](terminal/tinted/borland/iterm2.itermcolors) · [Ghostty](terminal/tinted/borland/ghostty) · [kitty](terminal/tinted/borland/kitty.conf) · [Alacritty](terminal/tinted/borland/alacritty.toml) · [WezTerm](terminal/tinted/borland/wezterm.toml) |
| Bosque | `bosque` | Dark | [desktop](previews/tinted/bosque-desktop.svg) · [terminal](previews/tinted/bosque-terminal.svg) | [Windows Terminal](terminal/tinted/bosque/windows-terminal.json) · [iTerm2](terminal/tinted/bosque/iterm2.itermcolors) · [Ghostty](terminal/tinted/bosque/ghostty) · [kitty](terminal/tinted/bosque/kitty.conf) · [Alacritty](terminal/tinted/bosque/alacritty.toml) · [WezTerm](terminal/tinted/bosque/wezterm.toml) |
| Brasa | `brasa` | Dark | [desktop](previews/tinted/brasa-desktop.svg) · [terminal](previews/tinted/brasa-terminal.svg) | [Windows Terminal](terminal/tinted/brasa/windows-terminal.json) · [iTerm2](terminal/tinted/brasa/iterm2.itermcolors) · [Ghostty](terminal/tinted/brasa/ghostty) · [kitty](terminal/tinted/brasa/kitty.conf) · [Alacritty](terminal/tinted/brasa/alacritty.toml) · [WezTerm](terminal/tinted/brasa/wezterm.toml) |
| Breeze | `breeze` | Dark | [desktop](previews/tinted/breeze-desktop.svg) · [terminal](previews/tinted/breeze-terminal.svg) | [Windows Terminal](terminal/tinted/breeze/windows-terminal.json) · [iTerm2](terminal/tinted/breeze/iterm2.itermcolors) · [Ghostty](terminal/tinted/breeze/ghostty) · [kitty](terminal/tinted/breeze/kitty.conf) · [Alacritty](terminal/tinted/breeze/alacritty.toml) · [WezTerm](terminal/tinted/breeze/wezterm.toml) |
| Brewer | `brewer` | Dark | [desktop](previews/tinted/brewer-desktop.svg) · [terminal](previews/tinted/brewer-terminal.svg) | [Windows Terminal](terminal/tinted/brewer/windows-terminal.json) · [iTerm2](terminal/tinted/brewer/iterm2.itermcolors) · [Ghostty](terminal/tinted/brewer/ghostty) · [kitty](terminal/tinted/brewer/kitty.conf) · [Alacritty](terminal/tinted/brewer/alacritty.toml) · [WezTerm](terminal/tinted/brewer/wezterm.toml) |
| Bright | `bright` | Dark | [desktop](previews/tinted/bright-desktop.svg) · [terminal](previews/tinted/bright-terminal.svg) | [Windows Terminal](terminal/tinted/bright/windows-terminal.json) · [iTerm2](terminal/tinted/bright/iterm2.itermcolors) · [Ghostty](terminal/tinted/bright/ghostty) · [kitty](terminal/tinted/bright/kitty.conf) · [Alacritty](terminal/tinted/bright/alacritty.toml) · [WezTerm](terminal/tinted/bright/wezterm.toml) |
| Broadcast | `broadcast` | Dark | [desktop](previews/tinted/broadcast-desktop.svg) · [terminal](previews/tinted/broadcast-terminal.svg) | [Windows Terminal](terminal/tinted/broadcast/windows-terminal.json) · [iTerm2](terminal/tinted/broadcast/iterm2.itermcolors) · [Ghostty](terminal/tinted/broadcast/ghostty) · [kitty](terminal/tinted/broadcast/kitty.conf) · [Alacritty](terminal/tinted/broadcast/alacritty.toml) · [WezTerm](terminal/tinted/broadcast/wezterm.toml) |
| Brogrammer | `brogrammer` | Dark | [desktop](previews/tinted/brogrammer-desktop.svg) · [terminal](previews/tinted/brogrammer-terminal.svg) | [Windows Terminal](terminal/tinted/brogrammer/windows-terminal.json) · [iTerm2](terminal/tinted/brogrammer/iterm2.itermcolors) · [Ghostty](terminal/tinted/brogrammer/ghostty) · [kitty](terminal/tinted/brogrammer/kitty.conf) · [Alacritty](terminal/tinted/brogrammer/alacritty.toml) · [WezTerm](terminal/tinted/brogrammer/wezterm.toml) |
| Builtin Dark | `builtin-dark` | Dark | [desktop](previews/tinted/builtin-dark-desktop.svg) · [terminal](previews/tinted/builtin-dark-terminal.svg) | [Windows Terminal](terminal/tinted/builtin-dark/windows-terminal.json) · [iTerm2](terminal/tinted/builtin-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/builtin-dark/ghostty) · [kitty](terminal/tinted/builtin-dark/kitty.conf) · [Alacritty](terminal/tinted/builtin-dark/alacritty.toml) · [WezTerm](terminal/tinted/builtin-dark/wezterm.toml) |
| Builtin Pastel Dark | `builtin-pastel-dark` | Dark | [desktop](previews/tinted/builtin-pastel-dark-desktop.svg) · [terminal](previews/tinted/builtin-pastel-dark-terminal.svg) | [Windows Terminal](terminal/tinted/builtin-pastel-dark/windows-terminal.json) · [iTerm2](terminal/tinted/builtin-pastel-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/builtin-pastel-dark/ghostty) · [kitty](terminal/tinted/builtin-pastel-dark/kitty.conf) · [Alacritty](terminal/tinted/builtin-pastel-dark/alacritty.toml) · [WezTerm](terminal/tinted/builtin-pastel-dark/wezterm.toml) |
| Builtin Solarized Dark | `builtin-solarized-dark` | Dark | [desktop](previews/tinted/builtin-solarized-dark-desktop.svg) · [terminal](previews/tinted/builtin-solarized-dark-terminal.svg) | [Windows Terminal](terminal/tinted/builtin-solarized-dark/windows-terminal.json) · [iTerm2](terminal/tinted/builtin-solarized-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/builtin-solarized-dark/ghostty) · [kitty](terminal/tinted/builtin-solarized-dark/kitty.conf) · [Alacritty](terminal/tinted/builtin-solarized-dark/alacritty.toml) · [WezTerm](terminal/tinted/builtin-solarized-dark/wezterm.toml) |
| Builtin Tango Dark | `builtin-tango-dark` | Dark | [desktop](previews/tinted/builtin-tango-dark-desktop.svg) · [terminal](previews/tinted/builtin-tango-dark-terminal.svg) | [Windows Terminal](terminal/tinted/builtin-tango-dark/windows-terminal.json) · [iTerm2](terminal/tinted/builtin-tango-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/builtin-tango-dark/ghostty) · [kitty](terminal/tinted/builtin-tango-dark/kitty.conf) · [Alacritty](terminal/tinted/builtin-tango-dark/alacritty.toml) · [WezTerm](terminal/tinted/builtin-tango-dark/wezterm.toml) |
| Cacao | `cacao` | Dark | [desktop](previews/tinted/cacao-desktop.svg) · [terminal](previews/tinted/cacao-terminal.svg) | [Windows Terminal](terminal/tinted/cacao/windows-terminal.json) · [iTerm2](terminal/tinted/cacao/iterm2.itermcolors) · [Ghostty](terminal/tinted/cacao/ghostty) · [kitty](terminal/tinted/cacao/kitty.conf) · [Alacritty](terminal/tinted/cacao/alacritty.toml) · [WezTerm](terminal/tinted/cacao/wezterm.toml) |
| carbonfox | `carbonfox` | Dark | [desktop](previews/tinted/carbonfox-desktop.svg) · [terminal](previews/tinted/carbonfox-terminal.svg) | [Windows Terminal](terminal/tinted/carbonfox/windows-terminal.json) · [iTerm2](terminal/tinted/carbonfox/iterm2.itermcolors) · [Ghostty](terminal/tinted/carbonfox/ghostty) · [kitty](terminal/tinted/carbonfox/kitty.conf) · [Alacritty](terminal/tinted/carbonfox/alacritty.toml) · [WezTerm](terminal/tinted/carbonfox/wezterm.toml) |
| Cerulean Signal Dark | `cerulean-signal-dark` | Dark | [desktop](previews/tinted/cerulean-signal-dark-desktop.svg) · [terminal](previews/tinted/cerulean-signal-dark-terminal.svg) | [Windows Terminal](terminal/tinted/cerulean-signal-dark/windows-terminal.json) · [iTerm2](terminal/tinted/cerulean-signal-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/cerulean-signal-dark/ghostty) · [kitty](terminal/tinted/cerulean-signal-dark/kitty.conf) · [Alacritty](terminal/tinted/cerulean-signal-dark/alacritty.toml) · [WezTerm](terminal/tinted/cerulean-signal-dark/wezterm.toml) |
| Cerulean Signal Light | `cerulean-signal-light` | Light | [desktop](previews/tinted/cerulean-signal-light-desktop.svg) · [terminal](previews/tinted/cerulean-signal-light-terminal.svg) | [Windows Terminal](terminal/tinted/cerulean-signal-light/windows-terminal.json) · [iTerm2](terminal/tinted/cerulean-signal-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/cerulean-signal-light/ghostty) · [kitty](terminal/tinted/cerulean-signal-light/kitty.conf) · [Alacritty](terminal/tinted/cerulean-signal-light/alacritty.toml) · [WezTerm](terminal/tinted/cerulean-signal-light/wezterm.toml) |
| Chalk | `chalk` | Dark | [desktop](previews/tinted/chalk-desktop.svg) · [terminal](previews/tinted/chalk-terminal.svg) | [Windows Terminal](terminal/tinted/chalk/windows-terminal.json) · [iTerm2](terminal/tinted/chalk/iterm2.itermcolors) · [Ghostty](terminal/tinted/chalk/ghostty) · [kitty](terminal/tinted/chalk/kitty.conf) · [Alacritty](terminal/tinted/chalk/alacritty.toml) · [WezTerm](terminal/tinted/chalk/wezterm.toml) |
| Chalkboard | `chalkboard` | Dark | [desktop](previews/tinted/chalkboard-desktop.svg) · [terminal](previews/tinted/chalkboard-terminal.svg) | [Windows Terminal](terminal/tinted/chalkboard/windows-terminal.json) · [iTerm2](terminal/tinted/chalkboard/iterm2.itermcolors) · [Ghostty](terminal/tinted/chalkboard/ghostty) · [kitty](terminal/tinted/chalkboard/kitty.conf) · [Alacritty](terminal/tinted/chalkboard/alacritty.toml) · [WezTerm](terminal/tinted/chalkboard/wezterm.toml) |
| Charcoal Dark | `charcoal-dark` | Dark | [desktop](previews/tinted/charcoal-dark-desktop.svg) · [terminal](previews/tinted/charcoal-dark-terminal.svg) | [Windows Terminal](terminal/tinted/charcoal-dark/windows-terminal.json) · [iTerm2](terminal/tinted/charcoal-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/charcoal-dark/ghostty) · [kitty](terminal/tinted/charcoal-dark/kitty.conf) · [Alacritty](terminal/tinted/charcoal-dark/alacritty.toml) · [WezTerm](terminal/tinted/charcoal-dark/wezterm.toml) |
| Charcoal Light | `charcoal-light` | Light | [desktop](previews/tinted/charcoal-light-desktop.svg) · [terminal](previews/tinted/charcoal-light-terminal.svg) | [Windows Terminal](terminal/tinted/charcoal-light/windows-terminal.json) · [iTerm2](terminal/tinted/charcoal-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/charcoal-light/ghostty) · [kitty](terminal/tinted/charcoal-light/kitty.conf) · [Alacritty](terminal/tinted/charcoal-light/alacritty.toml) · [WezTerm](terminal/tinted/charcoal-light/wezterm.toml) |
| Chicago Day | `chicago-day` | Light | [desktop](previews/tinted/chicago-day-desktop.svg) · [terminal](previews/tinted/chicago-day-terminal.svg) | [Windows Terminal](terminal/tinted/chicago-day/windows-terminal.json) · [iTerm2](terminal/tinted/chicago-day/iterm2.itermcolors) · [Ghostty](terminal/tinted/chicago-day/ghostty) · [kitty](terminal/tinted/chicago-day/kitty.conf) · [Alacritty](terminal/tinted/chicago-day/alacritty.toml) · [WezTerm](terminal/tinted/chicago-day/wezterm.toml) |
| Chicago Night | `chicago-night` | Dark | [desktop](previews/tinted/chicago-night-desktop.svg) · [terminal](previews/tinted/chicago-night-terminal.svg) | [Windows Terminal](terminal/tinted/chicago-night/windows-terminal.json) · [iTerm2](terminal/tinted/chicago-night/iterm2.itermcolors) · [Ghostty](terminal/tinted/chicago-night/ghostty) · [kitty](terminal/tinted/chicago-night/kitty.conf) · [Alacritty](terminal/tinted/chicago-night/alacritty.toml) · [WezTerm](terminal/tinted/chicago-night/wezterm.toml) |
| Chinoiserie | `chinoiserie` | Light | [desktop](previews/tinted/chinoiserie-desktop.svg) · [terminal](previews/tinted/chinoiserie-terminal.svg) | [Windows Terminal](terminal/tinted/chinoiserie/windows-terminal.json) · [iTerm2](terminal/tinted/chinoiserie/iterm2.itermcolors) · [Ghostty](terminal/tinted/chinoiserie/ghostty) · [kitty](terminal/tinted/chinoiserie/kitty.conf) · [Alacritty](terminal/tinted/chinoiserie/alacritty.toml) · [WezTerm](terminal/tinted/chinoiserie/wezterm.toml) |
| Chinoiserie Midnight | `chinoiserie-midnight` | Dark | [desktop](previews/tinted/chinoiserie-midnight-desktop.svg) · [terminal](previews/tinted/chinoiserie-midnight-terminal.svg) | [Windows Terminal](terminal/tinted/chinoiserie-midnight/windows-terminal.json) · [iTerm2](terminal/tinted/chinoiserie-midnight/iterm2.itermcolors) · [Ghostty](terminal/tinted/chinoiserie-midnight/ghostty) · [kitty](terminal/tinted/chinoiserie-midnight/kitty.conf) · [Alacritty](terminal/tinted/chinoiserie-midnight/alacritty.toml) · [WezTerm](terminal/tinted/chinoiserie-midnight/wezterm.toml) |
| Chinoiserie Morandi | `chinoiserie-morandi` | Dark | [desktop](previews/tinted/chinoiserie-morandi-desktop.svg) · [terminal](previews/tinted/chinoiserie-morandi-terminal.svg) | [Windows Terminal](terminal/tinted/chinoiserie-morandi/windows-terminal.json) · [iTerm2](terminal/tinted/chinoiserie-morandi/iterm2.itermcolors) · [Ghostty](terminal/tinted/chinoiserie-morandi/ghostty) · [kitty](terminal/tinted/chinoiserie-morandi/kitty.conf) · [Alacritty](terminal/tinted/chinoiserie-morandi/alacritty.toml) · [WezTerm](terminal/tinted/chinoiserie-morandi/wezterm.toml) |
| Chinoiserie Night | `chinoiserie-night` | Dark | [desktop](previews/tinted/chinoiserie-night-desktop.svg) · [terminal](previews/tinted/chinoiserie-night-terminal.svg) | [Windows Terminal](terminal/tinted/chinoiserie-night/windows-terminal.json) · [iTerm2](terminal/tinted/chinoiserie-night/iterm2.itermcolors) · [Ghostty](terminal/tinted/chinoiserie-night/ghostty) · [kitty](terminal/tinted/chinoiserie-night/kitty.conf) · [Alacritty](terminal/tinted/chinoiserie-night/alacritty.toml) · [WezTerm](terminal/tinted/chinoiserie-night/wezterm.toml) |
| Classic Dark | `classic-dark` | Dark | [desktop](previews/tinted/classic-dark-desktop.svg) · [terminal](previews/tinted/classic-dark-terminal.svg) | [Windows Terminal](terminal/tinted/classic-dark/windows-terminal.json) · [iTerm2](terminal/tinted/classic-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/classic-dark/ghostty) · [kitty](terminal/tinted/classic-dark/kitty.conf) · [Alacritty](terminal/tinted/classic-dark/alacritty.toml) · [WezTerm](terminal/tinted/classic-dark/wezterm.toml) |
| Classic Light | `classic-light` | Light | [desktop](previews/tinted/classic-light-desktop.svg) · [terminal](previews/tinted/classic-light-terminal.svg) | [Windows Terminal](terminal/tinted/classic-light/windows-terminal.json) · [iTerm2](terminal/tinted/classic-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/classic-light/ghostty) · [kitty](terminal/tinted/classic-light/kitty.conf) · [Alacritty](terminal/tinted/classic-light/alacritty.toml) · [WezTerm](terminal/tinted/classic-light/wezterm.toml) |
| Cobalt Neon | `cobalt-neon` | Dark | [desktop](previews/tinted/cobalt-neon-desktop.svg) · [terminal](previews/tinted/cobalt-neon-terminal.svg) | [Windows Terminal](terminal/tinted/cobalt-neon/windows-terminal.json) · [iTerm2](terminal/tinted/cobalt-neon/iterm2.itermcolors) · [Ghostty](terminal/tinted/cobalt-neon/ghostty) · [kitty](terminal/tinted/cobalt-neon/kitty.conf) · [Alacritty](terminal/tinted/cobalt-neon/alacritty.toml) · [WezTerm](terminal/tinted/cobalt-neon/wezterm.toml) |
| Colors | `colors` | Dark | [desktop](previews/tinted/colors-desktop.svg) · [terminal](previews/tinted/colors-terminal.svg) | [Windows Terminal](terminal/tinted/colors/windows-terminal.json) · [iTerm2](terminal/tinted/colors/iterm2.itermcolors) · [Ghostty](terminal/tinted/colors/ghostty) · [kitty](terminal/tinted/colors/kitty.conf) · [Alacritty](terminal/tinted/colors/alacritty.toml) · [WezTerm](terminal/tinted/colors/wezterm.toml) |
| Corduroy | `corduroy` | Dark | [desktop](previews/tinted/corduroy-desktop.svg) · [terminal](previews/tinted/corduroy-terminal.svg) | [Windows Terminal](terminal/tinted/corduroy/windows-terminal.json) · [iTerm2](terminal/tinted/corduroy/iterm2.itermcolors) · [Ghostty](terminal/tinted/corduroy/ghostty) · [kitty](terminal/tinted/corduroy/kitty.conf) · [Alacritty](terminal/tinted/corduroy/alacritty.toml) · [WezTerm](terminal/tinted/corduroy/wezterm.toml) |
| Corduroy Dark | `corduroy-dark` | Dark | [desktop](previews/tinted/corduroy-dark-desktop.svg) · [terminal](previews/tinted/corduroy-dark-terminal.svg) | [Windows Terminal](terminal/tinted/corduroy-dark/windows-terminal.json) · [iTerm2](terminal/tinted/corduroy-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/corduroy-dark/ghostty) · [kitty](terminal/tinted/corduroy-dark/kitty.conf) · [Alacritty](terminal/tinted/corduroy-dark/alacritty.toml) · [WezTerm](terminal/tinted/corduroy-dark/wezterm.toml) |
| Cupertino | `cupertino` | Light | [desktop](previews/tinted/cupertino-desktop.svg) · [terminal](previews/tinted/cupertino-terminal.svg) | [Windows Terminal](terminal/tinted/cupertino/windows-terminal.json) · [iTerm2](terminal/tinted/cupertino/iterm2.itermcolors) · [Ghostty](terminal/tinted/cupertino/ghostty) · [kitty](terminal/tinted/cupertino/kitty.conf) · [Alacritty](terminal/tinted/cupertino/alacritty.toml) · [WezTerm](terminal/tinted/cupertino/wezterm.toml) |
| Cyberdyne | `cyberdyne` | Dark | [desktop](previews/tinted/cyberdyne-desktop.svg) · [terminal](previews/tinted/cyberdyne-terminal.svg) | [Windows Terminal](terminal/tinted/cyberdyne/windows-terminal.json) · [iTerm2](terminal/tinted/cyberdyne/iterm2.itermcolors) · [Ghostty](terminal/tinted/cyberdyne/ghostty) · [kitty](terminal/tinted/cyberdyne/kitty.conf) · [Alacritty](terminal/tinted/cyberdyne/alacritty.toml) · [WezTerm](terminal/tinted/cyberdyne/wezterm.toml) |
| Da One Black | `da-one-black` | Dark | [desktop](previews/tinted/da-one-black-desktop.svg) · [terminal](previews/tinted/da-one-black-terminal.svg) | [Windows Terminal](terminal/tinted/da-one-black/windows-terminal.json) · [iTerm2](terminal/tinted/da-one-black/iterm2.itermcolors) · [Ghostty](terminal/tinted/da-one-black/ghostty) · [kitty](terminal/tinted/da-one-black/kitty.conf) · [Alacritty](terminal/tinted/da-one-black/alacritty.toml) · [WezTerm](terminal/tinted/da-one-black/wezterm.toml) |
| Da One Paper | `da-one-paper` | Light | [desktop](previews/tinted/da-one-paper-desktop.svg) · [terminal](previews/tinted/da-one-paper-terminal.svg) | [Windows Terminal](terminal/tinted/da-one-paper/windows-terminal.json) · [iTerm2](terminal/tinted/da-one-paper/iterm2.itermcolors) · [Ghostty](terminal/tinted/da-one-paper/ghostty) · [kitty](terminal/tinted/da-one-paper/kitty.conf) · [Alacritty](terminal/tinted/da-one-paper/alacritty.toml) · [WezTerm](terminal/tinted/da-one-paper/wezterm.toml) |
| DanQing | `danqing` | Dark | [desktop](previews/tinted/danqing-desktop.svg) · [terminal](previews/tinted/danqing-terminal.svg) | [Windows Terminal](terminal/tinted/danqing/windows-terminal.json) · [iTerm2](terminal/tinted/danqing/iterm2.itermcolors) · [Ghostty](terminal/tinted/danqing/ghostty) · [kitty](terminal/tinted/danqing/kitty.conf) · [Alacritty](terminal/tinted/danqing/alacritty.toml) · [WezTerm](terminal/tinted/danqing/wezterm.toml) |
| DanQing Light | `danqing-light` | Light | [desktop](previews/tinted/danqing-light-desktop.svg) · [terminal](previews/tinted/danqing-light-terminal.svg) | [Windows Terminal](terminal/tinted/danqing-light/windows-terminal.json) · [iTerm2](terminal/tinted/danqing-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/danqing-light/ghostty) · [kitty](terminal/tinted/danqing-light/kitty.conf) · [Alacritty](terminal/tinted/danqing-light/alacritty.toml) · [WezTerm](terminal/tinted/danqing-light/wezterm.toml) |
| Dark Plus | `dark-plus` | Dark | [desktop](previews/tinted/dark-plus-desktop.svg) · [terminal](previews/tinted/dark-plus-terminal.svg) | [Windows Terminal](terminal/tinted/dark-plus/windows-terminal.json) · [iTerm2](terminal/tinted/dark-plus/iterm2.itermcolors) · [Ghostty](terminal/tinted/dark-plus/ghostty) · [kitty](terminal/tinted/dark-plus/kitty.conf) · [Alacritty](terminal/tinted/dark-plus/alacritty.toml) · [WezTerm](terminal/tinted/dark-plus/wezterm.toml) |
| darkmoss | `darkmoss` | Dark | [desktop](previews/tinted/darkmoss-desktop.svg) · [terminal](previews/tinted/darkmoss-terminal.svg) | [Windows Terminal](terminal/tinted/darkmoss/windows-terminal.json) · [iTerm2](terminal/tinted/darkmoss/iterm2.itermcolors) · [Ghostty](terminal/tinted/darkmoss/ghostty) · [kitty](terminal/tinted/darkmoss/kitty.conf) · [Alacritty](terminal/tinted/darkmoss/alacritty.toml) · [WezTerm](terminal/tinted/darkmoss/wezterm.toml) |
| Dark Violet | `darkviolet` | Dark | [desktop](previews/tinted/darkviolet-desktop.svg) · [terminal](previews/tinted/darkviolet-terminal.svg) | [Windows Terminal](terminal/tinted/darkviolet/windows-terminal.json) · [iTerm2](terminal/tinted/darkviolet/iterm2.itermcolors) · [Ghostty](terminal/tinted/darkviolet/ghostty) · [kitty](terminal/tinted/darkviolet/kitty.conf) · [Alacritty](terminal/tinted/darkviolet/alacritty.toml) · [WezTerm](terminal/tinted/darkviolet/wezterm.toml) |
| dayfox | `dayfox` | Light | [desktop](previews/tinted/dayfox-desktop.svg) · [terminal](previews/tinted/dayfox-terminal.svg) | [Windows Terminal](terminal/tinted/dayfox/windows-terminal.json) · [iTerm2](terminal/tinted/dayfox/iterm2.itermcolors) · [Ghostty](terminal/tinted/dayfox/ghostty) · [kitty](terminal/tinted/dayfox/kitty.conf) · [Alacritty](terminal/tinted/dayfox/alacritty.toml) · [WezTerm](terminal/tinted/dayfox/wezterm.toml) |
| Decaf | `decaf` | Dark | [desktop](previews/tinted/decaf-desktop.svg) · [terminal](previews/tinted/decaf-terminal.svg) | [Windows Terminal](terminal/tinted/decaf/windows-terminal.json) · [iTerm2](terminal/tinted/decaf/iterm2.itermcolors) · [Ghostty](terminal/tinted/decaf/ghostty) · [kitty](terminal/tinted/decaf/kitty.conf) · [Alacritty](terminal/tinted/decaf/alacritty.toml) · [WezTerm](terminal/tinted/decaf/wezterm.toml) |
| deep | `deep` | Dark | [desktop](previews/tinted/deep-desktop.svg) · [terminal](previews/tinted/deep-terminal.svg) | [Windows Terminal](terminal/tinted/deep/windows-terminal.json) · [iTerm2](terminal/tinted/deep/iterm2.itermcolors) · [Ghostty](terminal/tinted/deep/ghostty) · [kitty](terminal/tinted/deep/kitty.conf) · [Alacritty](terminal/tinted/deep/alacritty.toml) · [WezTerm](terminal/tinted/deep/wezterm.toml) |
| Deep Oceanic Next | `deep-oceanic-next` | Dark | [desktop](previews/tinted/deep-oceanic-next-desktop.svg) · [terminal](previews/tinted/deep-oceanic-next-terminal.svg) | [Windows Terminal](terminal/tinted/deep-oceanic-next/windows-terminal.json) · [iTerm2](terminal/tinted/deep-oceanic-next/iterm2.itermcolors) · [Ghostty](terminal/tinted/deep-oceanic-next/ghostty) · [kitty](terminal/tinted/deep-oceanic-next/kitty.conf) · [Alacritty](terminal/tinted/deep-oceanic-next/alacritty.toml) · [WezTerm](terminal/tinted/deep-oceanic-next/wezterm.toml) |
| Default Dark | `default-dark` | Dark | [desktop](previews/tinted/default-dark-desktop.svg) · [terminal](previews/tinted/default-dark-terminal.svg) | [Windows Terminal](terminal/tinted/default-dark/windows-terminal.json) · [iTerm2](terminal/tinted/default-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/default-dark/ghostty) · [kitty](terminal/tinted/default-dark/kitty.conf) · [Alacritty](terminal/tinted/default-dark/alacritty.toml) · [WezTerm](terminal/tinted/default-dark/wezterm.toml) |
| Default Light | `default-light` | Light | [desktop](previews/tinted/default-light-desktop.svg) · [terminal](previews/tinted/default-light-terminal.svg) | [Windows Terminal](terminal/tinted/default-light/windows-terminal.json) · [iTerm2](terminal/tinted/default-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/default-light/ghostty) · [kitty](terminal/tinted/default-light/kitty.conf) · [Alacritty](terminal/tinted/default-light/alacritty.toml) · [WezTerm](terminal/tinted/default-light/wezterm.toml) |
| Digital Rain | `digital-rain` | Dark | [desktop](previews/tinted/digital-rain-desktop.svg) · [terminal](previews/tinted/digital-rain-terminal.svg) | [Windows Terminal](terminal/tinted/digital-rain/windows-terminal.json) · [iTerm2](terminal/tinted/digital-rain/iterm2.itermcolors) · [Ghostty](terminal/tinted/digital-rain/ghostty) · [kitty](terminal/tinted/digital-rain/kitty.conf) · [Alacritty](terminal/tinted/digital-rain/alacritty.toml) · [WezTerm](terminal/tinted/digital-rain/wezterm.toml) |
| dirtysea | `dirtysea` | Light | [desktop](previews/tinted/dirtysea-desktop.svg) · [terminal](previews/tinted/dirtysea-terminal.svg) | [Windows Terminal](terminal/tinted/dirtysea/windows-terminal.json) · [iTerm2](terminal/tinted/dirtysea/iterm2.itermcolors) · [Ghostty](terminal/tinted/dirtysea/ghostty) · [kitty](terminal/tinted/dirtysea/kitty.conf) · [Alacritty](terminal/tinted/dirtysea/alacritty.toml) · [WezTerm](terminal/tinted/dirtysea/wezterm.toml) |
| duskfox | `duskfox` | Dark | [desktop](previews/tinted/duskfox-desktop.svg) · [terminal](previews/tinted/duskfox-terminal.svg) | [Windows Terminal](terminal/tinted/duskfox/windows-terminal.json) · [iTerm2](terminal/tinted/duskfox/iterm2.itermcolors) · [Ghostty](terminal/tinted/duskfox/ghostty) · [kitty](terminal/tinted/duskfox/kitty.conf) · [Alacritty](terminal/tinted/duskfox/alacritty.toml) · [WezTerm](terminal/tinted/duskfox/wezterm.toml) |
| Earthsong | `earthsong` | Dark | [desktop](previews/tinted/earthsong-desktop.svg) · [terminal](previews/tinted/earthsong-terminal.svg) | [Windows Terminal](terminal/tinted/earthsong/windows-terminal.json) · [iTerm2](terminal/tinted/earthsong/iterm2.itermcolors) · [Ghostty](terminal/tinted/earthsong/ghostty) · [kitty](terminal/tinted/earthsong/kitty.conf) · [Alacritty](terminal/tinted/earthsong/alacritty.toml) · [WezTerm](terminal/tinted/earthsong/wezterm.toml) |
| Edge Dark | `edge-dark` | Dark | [desktop](previews/tinted/edge-dark-desktop.svg) · [terminal](previews/tinted/edge-dark-terminal.svg) | [Windows Terminal](terminal/tinted/edge-dark/windows-terminal.json) · [iTerm2](terminal/tinted/edge-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/edge-dark/ghostty) · [kitty](terminal/tinted/edge-dark/kitty.conf) · [Alacritty](terminal/tinted/edge-dark/alacritty.toml) · [WezTerm](terminal/tinted/edge-dark/wezterm.toml) |
| Edge Light | `edge-light` | Light | [desktop](previews/tinted/edge-light-desktop.svg) · [terminal](previews/tinted/edge-light-terminal.svg) | [Windows Terminal](terminal/tinted/edge-light/windows-terminal.json) · [iTerm2](terminal/tinted/edge-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/edge-light/ghostty) · [kitty](terminal/tinted/edge-light/kitty.conf) · [Alacritty](terminal/tinted/edge-light/alacritty.toml) · [WezTerm](terminal/tinted/edge-light/wezterm.toml) |
| Eighties | `eighties` | Dark | [desktop](previews/tinted/eighties-desktop.svg) · [terminal](previews/tinted/eighties-terminal.svg) | [Windows Terminal](terminal/tinted/eighties/windows-terminal.json) · [iTerm2](terminal/tinted/eighties/iterm2.itermcolors) · [Ghostty](terminal/tinted/eighties/ghostty) · [kitty](terminal/tinted/eighties/kitty.conf) · [Alacritty](terminal/tinted/eighties/alacritty.toml) · [WezTerm](terminal/tinted/eighties/wezterm.toml) |
| Eldritch | `eldritch` | Dark | [desktop](previews/tinted/eldritch-desktop.svg) · [terminal](previews/tinted/eldritch-terminal.svg) | [Windows Terminal](terminal/tinted/eldritch/windows-terminal.json) · [iTerm2](terminal/tinted/eldritch/iterm2.itermcolors) · [Ghostty](terminal/tinted/eldritch/ghostty) · [kitty](terminal/tinted/eldritch/kitty.conf) · [Alacritty](terminal/tinted/eldritch/alacritty.toml) · [WezTerm](terminal/tinted/eldritch/wezterm.toml) |
| Elementary | `elementary` | Dark | [desktop](previews/tinted/elementary-desktop.svg) · [terminal](previews/tinted/elementary-terminal.svg) | [Windows Terminal](terminal/tinted/elementary/windows-terminal.json) · [iTerm2](terminal/tinted/elementary/iterm2.itermcolors) · [Ghostty](terminal/tinted/elementary/ghostty) · [kitty](terminal/tinted/elementary/kitty.conf) · [Alacritty](terminal/tinted/elementary/alacritty.toml) · [WezTerm](terminal/tinted/elementary/wezterm.toml) |
| Embarcadero | `embarcadero` | Dark | [desktop](previews/tinted/embarcadero-desktop.svg) · [terminal](previews/tinted/embarcadero-terminal.svg) | [Windows Terminal](terminal/tinted/embarcadero/windows-terminal.json) · [iTerm2](terminal/tinted/embarcadero/iterm2.itermcolors) · [Ghostty](terminal/tinted/embarcadero/ghostty) · [kitty](terminal/tinted/embarcadero/kitty.conf) · [Alacritty](terminal/tinted/embarcadero/alacritty.toml) · [WezTerm](terminal/tinted/embarcadero/wezterm.toml) |
| Embers Light | `embers-light` | Light | [desktop](previews/tinted/embers-light-desktop.svg) · [terminal](previews/tinted/embers-light-terminal.svg) | [Windows Terminal](terminal/tinted/embers-light/windows-terminal.json) · [iTerm2](terminal/tinted/embers-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/embers-light/ghostty) · [kitty](terminal/tinted/embers-light/kitty.conf) · [Alacritty](terminal/tinted/embers-light/alacritty.toml) · [WezTerm](terminal/tinted/embers-light/wezterm.toml) |
| emil | `emil` | Light | [desktop](previews/tinted/emil-desktop.svg) · [terminal](previews/tinted/emil-terminal.svg) | [Windows Terminal](terminal/tinted/emil/windows-terminal.json) · [iTerm2](terminal/tinted/emil/iterm2.itermcolors) · [Ghostty](terminal/tinted/emil/ghostty) · [kitty](terminal/tinted/emil/kitty.conf) · [Alacritty](terminal/tinted/emil/alacritty.toml) · [WezTerm](terminal/tinted/emil/wezterm.toml) |
| ENCOM | `encom` | Dark | [desktop](previews/tinted/encom-desktop.svg) · [terminal](previews/tinted/encom-terminal.svg) | [Windows Terminal](terminal/tinted/encom/windows-terminal.json) · [iTerm2](terminal/tinted/encom/iterm2.itermcolors) · [Ghostty](terminal/tinted/encom/ghostty) · [kitty](terminal/tinted/encom/kitty.conf) · [Alacritty](terminal/tinted/encom/alacritty.toml) · [WezTerm](terminal/tinted/encom/wezterm.toml) |
| Equilibrium Dark | `equilibrium-dark` | Dark | [desktop](previews/tinted/equilibrium-dark-desktop.svg) · [terminal](previews/tinted/equilibrium-dark-terminal.svg) | [Windows Terminal](terminal/tinted/equilibrium-dark/windows-terminal.json) · [iTerm2](terminal/tinted/equilibrium-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/equilibrium-dark/ghostty) · [kitty](terminal/tinted/equilibrium-dark/kitty.conf) · [Alacritty](terminal/tinted/equilibrium-dark/alacritty.toml) · [WezTerm](terminal/tinted/equilibrium-dark/wezterm.toml) |
| Equilibrium Gray Light | `equilibrium-gray-light` | Light | [desktop](previews/tinted/equilibrium-gray-light-desktop.svg) · [terminal](previews/tinted/equilibrium-gray-light-terminal.svg) | [Windows Terminal](terminal/tinted/equilibrium-gray-light/windows-terminal.json) · [iTerm2](terminal/tinted/equilibrium-gray-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/equilibrium-gray-light/ghostty) · [kitty](terminal/tinted/equilibrium-gray-light/kitty.conf) · [Alacritty](terminal/tinted/equilibrium-gray-light/alacritty.toml) · [WezTerm](terminal/tinted/equilibrium-gray-light/wezterm.toml) |
| Espresso | `espresso` | Dark | [desktop](previews/tinted/espresso-desktop.svg) · [terminal](previews/tinted/espresso-terminal.svg) | [Windows Terminal](terminal/tinted/espresso/windows-terminal.json) · [iTerm2](terminal/tinted/espresso/iterm2.itermcolors) · [Ghostty](terminal/tinted/espresso/ghostty) · [kitty](terminal/tinted/espresso/kitty.conf) · [Alacritty](terminal/tinted/espresso/alacritty.toml) · [WezTerm](terminal/tinted/espresso/wezterm.toml) |
| Espresso Libre | `espresso-libre` | Dark | [desktop](previews/tinted/espresso-libre-desktop.svg) · [terminal](previews/tinted/espresso-libre-terminal.svg) | [Windows Terminal](terminal/tinted/espresso-libre/windows-terminal.json) · [iTerm2](terminal/tinted/espresso-libre/iterm2.itermcolors) · [Ghostty](terminal/tinted/espresso-libre/ghostty) · [kitty](terminal/tinted/espresso-libre/kitty.conf) · [Alacritty](terminal/tinted/espresso-libre/alacritty.toml) · [WezTerm](terminal/tinted/espresso-libre/wezterm.toml) |
| Evenok Dark | `evenok-dark` | Dark | [desktop](previews/tinted/evenok-dark-desktop.svg) · [terminal](previews/tinted/evenok-dark-terminal.svg) | [Windows Terminal](terminal/tinted/evenok-dark/windows-terminal.json) · [iTerm2](terminal/tinted/evenok-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/evenok-dark/ghostty) · [kitty](terminal/tinted/evenok-dark/kitty.conf) · [Alacritty](terminal/tinted/evenok-dark/alacritty.toml) · [WezTerm](terminal/tinted/evenok-dark/wezterm.toml) |
| Everforest Dark Hard | `everforest-dark-hard` | Dark | [desktop](previews/tinted/everforest-dark-hard-desktop.svg) · [terminal](previews/tinted/everforest-dark-hard-terminal.svg) | [Windows Terminal](terminal/tinted/everforest-dark-hard/windows-terminal.json) · [iTerm2](terminal/tinted/everforest-dark-hard/iterm2.itermcolors) · [Ghostty](terminal/tinted/everforest-dark-hard/ghostty) · [kitty](terminal/tinted/everforest-dark-hard/kitty.conf) · [Alacritty](terminal/tinted/everforest-dark-hard/alacritty.toml) · [WezTerm](terminal/tinted/everforest-dark-hard/wezterm.toml) |
| Everforest Light (Hard) | `everforest-light-hard` | Light | [desktop](previews/tinted/everforest-light-hard-desktop.svg) · [terminal](previews/tinted/everforest-light-hard-terminal.svg) | [Windows Terminal](terminal/tinted/everforest-light-hard/windows-terminal.json) · [iTerm2](terminal/tinted/everforest-light-hard/iterm2.itermcolors) · [Ghostty](terminal/tinted/everforest-light-hard/ghostty) · [kitty](terminal/tinted/everforest-light-hard/kitty.conf) · [Alacritty](terminal/tinted/everforest-light-hard/alacritty.toml) · [WezTerm](terminal/tinted/everforest-light-hard/wezterm.toml) |
| Fideloper | `fideloper` | Dark | [desktop](previews/tinted/fideloper-desktop.svg) · [terminal](previews/tinted/fideloper-terminal.svg) | [Windows Terminal](terminal/tinted/fideloper/windows-terminal.json) · [iTerm2](terminal/tinted/fideloper/iterm2.itermcolors) · [Ghostty](terminal/tinted/fideloper/ghostty) · [kitty](terminal/tinted/fideloper/kitty.conf) · [Alacritty](terminal/tinted/fideloper/alacritty.toml) · [WezTerm](terminal/tinted/fideloper/wezterm.toml) |
| Firefox Dev | `firefox-dev` | Dark | [desktop](previews/tinted/firefox-dev-desktop.svg) · [terminal](previews/tinted/firefox-dev-terminal.svg) | [Windows Terminal](terminal/tinted/firefox-dev/windows-terminal.json) · [iTerm2](terminal/tinted/firefox-dev/iterm2.itermcolors) · [Ghostty](terminal/tinted/firefox-dev/ghostty) · [kitty](terminal/tinted/firefox-dev/kitty.conf) · [Alacritty](terminal/tinted/firefox-dev/alacritty.toml) · [WezTerm](terminal/tinted/firefox-dev/wezterm.toml) |
| Fish Tank | `fish-tank` | Dark | [desktop](previews/tinted/fish-tank-desktop.svg) · [terminal](previews/tinted/fish-tank-terminal.svg) | [Windows Terminal](terminal/tinted/fish-tank/windows-terminal.json) · [iTerm2](terminal/tinted/fish-tank/iterm2.itermcolors) · [Ghostty](terminal/tinted/fish-tank/ghostty) · [kitty](terminal/tinted/fish-tank/kitty.conf) · [Alacritty](terminal/tinted/fish-tank/alacritty.toml) · [WezTerm](terminal/tinted/fish-tank/wezterm.toml) |
| Flatland | `flatland` | Dark | [desktop](previews/tinted/flatland-desktop.svg) · [terminal](previews/tinted/flatland-terminal.svg) | [Windows Terminal](terminal/tinted/flatland/windows-terminal.json) · [iTerm2](terminal/tinted/flatland/iterm2.itermcolors) · [Ghostty](terminal/tinted/flatland/ghostty) · [kitty](terminal/tinted/flatland/kitty.conf) · [Alacritty](terminal/tinted/flatland/alacritty.toml) · [WezTerm](terminal/tinted/flatland/wezterm.toml) |
| Flexoki Dark | `flexoki-dark` | Dark | [desktop](previews/tinted/flexoki-dark-desktop.svg) · [terminal](previews/tinted/flexoki-dark-terminal.svg) | [Windows Terminal](terminal/tinted/flexoki-dark/windows-terminal.json) · [iTerm2](terminal/tinted/flexoki-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/flexoki-dark/ghostty) · [kitty](terminal/tinted/flexoki-dark/kitty.conf) · [Alacritty](terminal/tinted/flexoki-dark/alacritty.toml) · [WezTerm](terminal/tinted/flexoki-dark/wezterm.toml) |
| Flexoki Light | `flexoki-light` | Light | [desktop](previews/tinted/flexoki-light-desktop.svg) · [terminal](previews/tinted/flexoki-light-terminal.svg) | [Windows Terminal](terminal/tinted/flexoki-light/windows-terminal.json) · [iTerm2](terminal/tinted/flexoki-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/flexoki-light/ghostty) · [kitty](terminal/tinted/flexoki-light/kitty.conf) · [Alacritty](terminal/tinted/flexoki-light/alacritty.toml) · [WezTerm](terminal/tinted/flexoki-light/wezterm.toml) |
| Floraverse | `floraverse` | Dark | [desktop](previews/tinted/floraverse-desktop.svg) · [terminal](previews/tinted/floraverse-terminal.svg) | [Windows Terminal](terminal/tinted/floraverse/windows-terminal.json) · [iTerm2](terminal/tinted/floraverse/iterm2.itermcolors) · [Ghostty](terminal/tinted/floraverse/ghostty) · [kitty](terminal/tinted/floraverse/kitty.conf) · [Alacritty](terminal/tinted/floraverse/alacritty.toml) · [WezTerm](terminal/tinted/floraverse/wezterm.toml) |
| Forest Blue | `forest-blue` | Dark | [desktop](previews/tinted/forest-blue-desktop.svg) · [terminal](previews/tinted/forest-blue-terminal.svg) | [Windows Terminal](terminal/tinted/forest-blue/windows-terminal.json) · [iTerm2](terminal/tinted/forest-blue/iterm2.itermcolors) · [Ghostty](terminal/tinted/forest-blue/ghostty) · [kitty](terminal/tinted/forest-blue/kitty.conf) · [Alacritty](terminal/tinted/forest-blue/alacritty.toml) · [WezTerm](terminal/tinted/forest-blue/wezterm.toml) |
| Framer | `framer` | Dark | [desktop](previews/tinted/framer-desktop.svg) · [terminal](previews/tinted/framer-terminal.svg) | [Windows Terminal](terminal/tinted/framer/windows-terminal.json) · [iTerm2](terminal/tinted/framer/iterm2.itermcolors) · [Ghostty](terminal/tinted/framer/ghostty) · [kitty](terminal/tinted/framer/kitty.conf) · [Alacritty](terminal/tinted/framer/alacritty.toml) · [WezTerm](terminal/tinted/framer/wezterm.toml) |
| Front End Delight | `front-end-delight` | Dark | [desktop](previews/tinted/front-end-delight-desktop.svg) · [terminal](previews/tinted/front-end-delight-terminal.svg) | [Windows Terminal](terminal/tinted/front-end-delight/windows-terminal.json) · [iTerm2](terminal/tinted/front-end-delight/iterm2.itermcolors) · [Ghostty](terminal/tinted/front-end-delight/ghostty) · [kitty](terminal/tinted/front-end-delight/kitty.conf) · [Alacritty](terminal/tinted/front-end-delight/alacritty.toml) · [WezTerm](terminal/tinted/front-end-delight/wezterm.toml) |
| Fruit Soda | `fruit-soda` | Light | [desktop](previews/tinted/fruit-soda-desktop.svg) · [terminal](previews/tinted/fruit-soda-terminal.svg) | [Windows Terminal](terminal/tinted/fruit-soda/windows-terminal.json) · [iTerm2](terminal/tinted/fruit-soda/iterm2.itermcolors) · [Ghostty](terminal/tinted/fruit-soda/ghostty) · [kitty](terminal/tinted/fruit-soda/kitty.conf) · [Alacritty](terminal/tinted/fruit-soda/alacritty.toml) · [WezTerm](terminal/tinted/fruit-soda/wezterm.toml) |
| Fun Forrest | `fun-forrest` | Dark | [desktop](previews/tinted/fun-forrest-desktop.svg) · [terminal](previews/tinted/fun-forrest-terminal.svg) | [Windows Terminal](terminal/tinted/fun-forrest/windows-terminal.json) · [iTerm2](terminal/tinted/fun-forrest/iterm2.itermcolors) · [Ghostty](terminal/tinted/fun-forrest/ghostty) · [kitty](terminal/tinted/fun-forrest/kitty.conf) · [Alacritty](terminal/tinted/fun-forrest/alacritty.toml) · [WezTerm](terminal/tinted/fun-forrest/wezterm.toml) |
| Gigavolt | `gigavolt` | Dark | [desktop](previews/tinted/gigavolt-desktop.svg) · [terminal](previews/tinted/gigavolt-terminal.svg) | [Windows Terminal](terminal/tinted/gigavolt/windows-terminal.json) · [iTerm2](terminal/tinted/gigavolt/iterm2.itermcolors) · [Ghostty](terminal/tinted/gigavolt/ghostty) · [kitty](terminal/tinted/gigavolt/kitty.conf) · [Alacritty](terminal/tinted/gigavolt/alacritty.toml) · [WezTerm](terminal/tinted/gigavolt/wezterm.toml) |
| Google Dark | `google-dark` | Dark | [desktop](previews/tinted/google-dark-desktop.svg) · [terminal](previews/tinted/google-dark-terminal.svg) | [Windows Terminal](terminal/tinted/google-dark/windows-terminal.json) · [iTerm2](terminal/tinted/google-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/google-dark/ghostty) · [kitty](terminal/tinted/google-dark/kitty.conf) · [Alacritty](terminal/tinted/google-dark/alacritty.toml) · [WezTerm](terminal/tinted/google-dark/wezterm.toml) |
| Google Light | `google-light` | Light | [desktop](previews/tinted/google-light-desktop.svg) · [terminal](previews/tinted/google-light-terminal.svg) | [Windows Terminal](terminal/tinted/google-light/windows-terminal.json) · [iTerm2](terminal/tinted/google-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/google-light/ghostty) · [kitty](terminal/tinted/google-light/kitty.conf) · [Alacritty](terminal/tinted/google-light/alacritty.toml) · [WezTerm](terminal/tinted/google-light/wezterm.toml) |
| Grayscale Dark | `grayscale-dark` | Dark | [desktop](previews/tinted/grayscale-dark-desktop.svg) · [terminal](previews/tinted/grayscale-dark-terminal.svg) | [Windows Terminal](terminal/tinted/grayscale-dark/windows-terminal.json) · [iTerm2](terminal/tinted/grayscale-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/grayscale-dark/ghostty) · [kitty](terminal/tinted/grayscale-dark/kitty.conf) · [Alacritty](terminal/tinted/grayscale-dark/alacritty.toml) · [WezTerm](terminal/tinted/grayscale-dark/wezterm.toml) |
| Grayscale Light | `grayscale-light` | Light | [desktop](previews/tinted/grayscale-light-desktop.svg) · [terminal](previews/tinted/grayscale-light-terminal.svg) | [Windows Terminal](terminal/tinted/grayscale-light/windows-terminal.json) · [iTerm2](terminal/tinted/grayscale-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/grayscale-light/ghostty) · [kitty](terminal/tinted/grayscale-light/kitty.conf) · [Alacritty](terminal/tinted/grayscale-light/alacritty.toml) · [WezTerm](terminal/tinted/grayscale-light/wezterm.toml) |
| Gruber | `gruber` | Dark | [desktop](previews/tinted/gruber-desktop.svg) · [terminal](previews/tinted/gruber-terminal.svg) | [Windows Terminal](terminal/tinted/gruber/windows-terminal.json) · [iTerm2](terminal/tinted/gruber/iterm2.itermcolors) · [Ghostty](terminal/tinted/gruber/ghostty) · [kitty](terminal/tinted/gruber/kitty.conf) · [Alacritty](terminal/tinted/gruber/alacritty.toml) · [WezTerm](terminal/tinted/gruber/wezterm.toml) |
| Gruvbox Dark Medium (Forest) | `gruvbox-dark-medium-forest` | Dark | [desktop](previews/tinted/gruvbox-dark-medium-forest-desktop.svg) · [terminal](previews/tinted/gruvbox-dark-medium-forest-terminal.svg) | [Windows Terminal](terminal/tinted/gruvbox-dark-medium-forest/windows-terminal.json) · [iTerm2](terminal/tinted/gruvbox-dark-medium-forest/iterm2.itermcolors) · [Ghostty](terminal/tinted/gruvbox-dark-medium-forest/ghostty) · [kitty](terminal/tinted/gruvbox-dark-medium-forest/kitty.conf) · [Alacritty](terminal/tinted/gruvbox-dark-medium-forest/alacritty.toml) · [WezTerm](terminal/tinted/gruvbox-dark-medium-forest/wezterm.toml) |
| Gruvbox dark, pale | `gruvbox-dark-pale` | Dark | [desktop](previews/tinted/gruvbox-dark-pale-desktop.svg) · [terminal](previews/tinted/gruvbox-dark-pale-terminal.svg) | [Windows Terminal](terminal/tinted/gruvbox-dark-pale/windows-terminal.json) · [iTerm2](terminal/tinted/gruvbox-dark-pale/iterm2.itermcolors) · [Ghostty](terminal/tinted/gruvbox-dark-pale/ghostty) · [kitty](terminal/tinted/gruvbox-dark-pale/kitty.conf) · [Alacritty](terminal/tinted/gruvbox-dark-pale/alacritty.toml) · [WezTerm](terminal/tinted/gruvbox-dark-pale/wezterm.toml) |
| Gruvbox Material Dark, Hard | `gruvbox-material-dark-hard` | Dark | [desktop](previews/tinted/gruvbox-material-dark-hard-desktop.svg) · [terminal](previews/tinted/gruvbox-material-dark-hard-terminal.svg) | [Windows Terminal](terminal/tinted/gruvbox-material-dark-hard/windows-terminal.json) · [iTerm2](terminal/tinted/gruvbox-material-dark-hard/iterm2.itermcolors) · [Ghostty](terminal/tinted/gruvbox-material-dark-hard/ghostty) · [kitty](terminal/tinted/gruvbox-material-dark-hard/kitty.conf) · [Alacritty](terminal/tinted/gruvbox-material-dark-hard/alacritty.toml) · [WezTerm](terminal/tinted/gruvbox-material-dark-hard/wezterm.toml) |
| Gruvbox Material Light, Hard | `gruvbox-material-light-hard` | Light | [desktop](previews/tinted/gruvbox-material-light-hard-desktop.svg) · [terminal](previews/tinted/gruvbox-material-light-hard-terminal.svg) | [Windows Terminal](terminal/tinted/gruvbox-material-light-hard/windows-terminal.json) · [iTerm2](terminal/tinted/gruvbox-material-light-hard/iterm2.itermcolors) · [Ghostty](terminal/tinted/gruvbox-material-light-hard/ghostty) · [kitty](terminal/tinted/gruvbox-material-light-hard/kitty.conf) · [Alacritty](terminal/tinted/gruvbox-material-light-hard/alacritty.toml) · [WezTerm](terminal/tinted/gruvbox-material-light-hard/wezterm.toml) |
| Hacktober | `hacktober` | Dark | [desktop](previews/tinted/hacktober-desktop.svg) · [terminal](previews/tinted/hacktober-terminal.svg) | [Windows Terminal](terminal/tinted/hacktober/windows-terminal.json) · [iTerm2](terminal/tinted/hacktober/iterm2.itermcolors) · [Ghostty](terminal/tinted/hacktober/ghostty) · [kitty](terminal/tinted/hacktober/kitty.conf) · [Alacritty](terminal/tinted/hacktober/alacritty.toml) · [WezTerm](terminal/tinted/hacktober/wezterm.toml) |
| Hardhacker | `hardhacker` | Dark | [desktop](previews/tinted/hardhacker-desktop.svg) · [terminal](previews/tinted/hardhacker-terminal.svg) | [Windows Terminal](terminal/tinted/hardhacker/windows-terminal.json) · [iTerm2](terminal/tinted/hardhacker/iterm2.itermcolors) · [Ghostty](terminal/tinted/hardhacker/ghostty) · [kitty](terminal/tinted/hardhacker/kitty.conf) · [Alacritty](terminal/tinted/hardhacker/alacritty.toml) · [WezTerm](terminal/tinted/hardhacker/wezterm.toml) |
| Harmonic16 Dark | `harmonic16-dark` | Dark | [desktop](previews/tinted/harmonic16-dark-desktop.svg) · [terminal](previews/tinted/harmonic16-dark-terminal.svg) | [Windows Terminal](terminal/tinted/harmonic16-dark/windows-terminal.json) · [iTerm2](terminal/tinted/harmonic16-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/harmonic16-dark/ghostty) · [kitty](terminal/tinted/harmonic16-dark/kitty.conf) · [Alacritty](terminal/tinted/harmonic16-dark/alacritty.toml) · [WezTerm](terminal/tinted/harmonic16-dark/wezterm.toml) |
| Harmonic16 Light | `harmonic16-light` | Light | [desktop](previews/tinted/harmonic16-light-desktop.svg) · [terminal](previews/tinted/harmonic16-light-terminal.svg) | [Windows Terminal](terminal/tinted/harmonic16-light/windows-terminal.json) · [iTerm2](terminal/tinted/harmonic16-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/harmonic16-light/ghostty) · [kitty](terminal/tinted/harmonic16-light/kitty.conf) · [Alacritty](terminal/tinted/harmonic16-light/alacritty.toml) · [WezTerm](terminal/tinted/harmonic16-light/wezterm.toml) |
| Heetch Dark | `heetch` | Dark | [desktop](previews/tinted/heetch-desktop.svg) · [terminal](previews/tinted/heetch-terminal.svg) | [Windows Terminal](terminal/tinted/heetch/windows-terminal.json) · [iTerm2](terminal/tinted/heetch/iterm2.itermcolors) · [Ghostty](terminal/tinted/heetch/ghostty) · [kitty](terminal/tinted/heetch/kitty.conf) · [Alacritty](terminal/tinted/heetch/alacritty.toml) · [WezTerm](terminal/tinted/heetch/wezterm.toml) |
| Heetch Light | `heetch-light` | Light | [desktop](previews/tinted/heetch-light-desktop.svg) · [terminal](previews/tinted/heetch-light-terminal.svg) | [Windows Terminal](terminal/tinted/heetch-light/windows-terminal.json) · [iTerm2](terminal/tinted/heetch-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/heetch-light/ghostty) · [kitty](terminal/tinted/heetch-light/kitty.conf) · [Alacritty](terminal/tinted/heetch-light/alacritty.toml) · [WezTerm](terminal/tinted/heetch-light/wezterm.toml) |
| Helios | `helios` | Dark | [desktop](previews/tinted/helios-desktop.svg) · [terminal](previews/tinted/helios-terminal.svg) | [Windows Terminal](terminal/tinted/helios/windows-terminal.json) · [iTerm2](terminal/tinted/helios/iterm2.itermcolors) · [Ghostty](terminal/tinted/helios/ghostty) · [kitty](terminal/tinted/helios/kitty.conf) · [Alacritty](terminal/tinted/helios/alacritty.toml) · [WezTerm](terminal/tinted/helios/wezterm.toml) |
| Helsinki | `helsinki` | Light | [desktop](previews/tinted/helsinki-desktop.svg) · [terminal](previews/tinted/helsinki-terminal.svg) | [Windows Terminal](terminal/tinted/helsinki/windows-terminal.json) · [iTerm2](terminal/tinted/helsinki/iterm2.itermcolors) · [Ghostty](terminal/tinted/helsinki/ghostty) · [kitty](terminal/tinted/helsinki/kitty.conf) · [Alacritty](terminal/tinted/helsinki/alacritty.toml) · [WezTerm](terminal/tinted/helsinki/wezterm.toml) |
| Highway | `highway` | Dark | [desktop](previews/tinted/highway-desktop.svg) · [terminal](previews/tinted/highway-terminal.svg) | [Windows Terminal](terminal/tinted/highway/windows-terminal.json) · [iTerm2](terminal/tinted/highway/iterm2.itermcolors) · [Ghostty](terminal/tinted/highway/ghostty) · [kitty](terminal/tinted/highway/kitty.conf) · [Alacritty](terminal/tinted/highway/alacritty.toml) · [WezTerm](terminal/tinted/highway/wezterm.toml) |
| Hipster Green | `hipster-green` | Dark | [desktop](previews/tinted/hipster-green-desktop.svg) · [terminal](previews/tinted/hipster-green-terminal.svg) | [Windows Terminal](terminal/tinted/hipster-green/windows-terminal.json) · [iTerm2](terminal/tinted/hipster-green/iterm2.itermcolors) · [Ghostty](terminal/tinted/hipster-green/ghostty) · [kitty](terminal/tinted/hipster-green/kitty.conf) · [Alacritty](terminal/tinted/hipster-green/alacritty.toml) · [WezTerm](terminal/tinted/hipster-green/wezterm.toml) |
| Homebrew | `homebrew` | Dark | [desktop](previews/tinted/homebrew-desktop.svg) · [terminal](previews/tinted/homebrew-terminal.svg) | [Windows Terminal](terminal/tinted/homebrew/windows-terminal.json) · [iTerm2](terminal/tinted/homebrew/iterm2.itermcolors) · [Ghostty](terminal/tinted/homebrew/ghostty) · [kitty](terminal/tinted/homebrew/kitty.conf) · [Alacritty](terminal/tinted/homebrew/alacritty.toml) · [WezTerm](terminal/tinted/homebrew/wezterm.toml) |
| Humanoid dark | `humanoid-dark` | Dark | [desktop](previews/tinted/humanoid-dark-desktop.svg) · [terminal](previews/tinted/humanoid-dark-terminal.svg) | [Windows Terminal](terminal/tinted/humanoid-dark/windows-terminal.json) · [iTerm2](terminal/tinted/humanoid-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/humanoid-dark/ghostty) · [kitty](terminal/tinted/humanoid-dark/kitty.conf) · [Alacritty](terminal/tinted/humanoid-dark/alacritty.toml) · [WezTerm](terminal/tinted/humanoid-dark/wezterm.toml) |
| Humanoid light | `humanoid-light` | Light | [desktop](previews/tinted/humanoid-light-desktop.svg) · [terminal](previews/tinted/humanoid-light-terminal.svg) | [Windows Terminal](terminal/tinted/humanoid-light/windows-terminal.json) · [iTerm2](terminal/tinted/humanoid-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/humanoid-light/ghostty) · [kitty](terminal/tinted/humanoid-light/kitty.conf) · [Alacritty](terminal/tinted/humanoid-light/alacritty.toml) · [WezTerm](terminal/tinted/humanoid-light/wezterm.toml) |
| iA Dark | `ia-dark` | Dark | [desktop](previews/tinted/ia-dark-desktop.svg) · [terminal](previews/tinted/ia-dark-terminal.svg) | [Windows Terminal](terminal/tinted/ia-dark/windows-terminal.json) · [iTerm2](terminal/tinted/ia-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/ia-dark/ghostty) · [kitty](terminal/tinted/ia-dark/kitty.conf) · [Alacritty](terminal/tinted/ia-dark/alacritty.toml) · [WezTerm](terminal/tinted/ia-dark/wezterm.toml) |
| iA Light | `ia-light` | Light | [desktop](previews/tinted/ia-light-desktop.svg) · [terminal](previews/tinted/ia-light-terminal.svg) | [Windows Terminal](terminal/tinted/ia-light/windows-terminal.json) · [iTerm2](terminal/tinted/ia-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/ia-light/ghostty) · [kitty](terminal/tinted/ia-light/kitty.conf) · [Alacritty](terminal/tinted/ia-light/alacritty.toml) · [WezTerm](terminal/tinted/ia-light/wezterm.toml) |
| IC-Green-PPL | `ic-green-ppl` | Dark | [desktop](previews/tinted/ic-green-ppl-desktop.svg) · [terminal](previews/tinted/ic-green-ppl-terminal.svg) | [Windows Terminal](terminal/tinted/ic-green-ppl/windows-terminal.json) · [iTerm2](terminal/tinted/ic-green-ppl/iterm2.itermcolors) · [Ghostty](terminal/tinted/ic-green-ppl/ghostty) · [kitty](terminal/tinted/ic-green-ppl/kitty.conf) · [Alacritty](terminal/tinted/ic-green-ppl/alacritty.toml) · [WezTerm](terminal/tinted/ic-green-ppl/wezterm.toml) |
| IC-Orange-PPL | `ic-orange-ppl` | Dark | [desktop](previews/tinted/ic-orange-ppl-desktop.svg) · [terminal](previews/tinted/ic-orange-ppl-terminal.svg) | [Windows Terminal](terminal/tinted/ic-orange-ppl/windows-terminal.json) · [iTerm2](terminal/tinted/ic-orange-ppl/iterm2.itermcolors) · [Ghostty](terminal/tinted/ic-orange-ppl/ghostty) · [kitty](terminal/tinted/ic-orange-ppl/kitty.conf) · [Alacritty](terminal/tinted/ic-orange-ppl/alacritty.toml) · [WezTerm](terminal/tinted/ic-orange-ppl/wezterm.toml) |
| Idle Toes | `idle-toes` | Dark | [desktop](previews/tinted/idle-toes-desktop.svg) · [terminal](previews/tinted/idle-toes-terminal.svg) | [Windows Terminal](terminal/tinted/idle-toes/windows-terminal.json) · [iTerm2](terminal/tinted/idle-toes/iterm2.itermcolors) · [Ghostty](terminal/tinted/idle-toes/ghostty) · [kitty](terminal/tinted/idle-toes/kitty.conf) · [Alacritty](terminal/tinted/idle-toes/alacritty.toml) · [WezTerm](terminal/tinted/idle-toes/wezterm.toml) |
| IR Black | `irblack` | Dark | [desktop](previews/tinted/irblack-desktop.svg) · [terminal](previews/tinted/irblack-terminal.svg) | [Windows Terminal](terminal/tinted/irblack/windows-terminal.json) · [iTerm2](terminal/tinted/irblack/iterm2.itermcolors) · [Ghostty](terminal/tinted/irblack/ghostty) · [kitty](terminal/tinted/irblack/kitty.conf) · [Alacritty](terminal/tinted/irblack/alacritty.toml) · [WezTerm](terminal/tinted/irblack/wezterm.toml) |
| Isotope | `isotope` | Dark | [desktop](previews/tinted/isotope-desktop.svg) · [terminal](previews/tinted/isotope-terminal.svg) | [Windows Terminal](terminal/tinted/isotope/windows-terminal.json) · [iTerm2](terminal/tinted/isotope/iterm2.itermcolors) · [Ghostty](terminal/tinted/isotope/ghostty) · [kitty](terminal/tinted/isotope/kitty.conf) · [Alacritty](terminal/tinted/isotope/alacritty.toml) · [WezTerm](terminal/tinted/isotope/wezterm.toml) |
| Jackie Brown | `jackie-brown` | Dark | [desktop](previews/tinted/jackie-brown-desktop.svg) · [terminal](previews/tinted/jackie-brown-terminal.svg) | [Windows Terminal](terminal/tinted/jackie-brown/windows-terminal.json) · [iTerm2](terminal/tinted/jackie-brown/iterm2.itermcolors) · [Ghostty](terminal/tinted/jackie-brown/ghostty) · [kitty](terminal/tinted/jackie-brown/kitty.conf) · [Alacritty](terminal/tinted/jackie-brown/alacritty.toml) · [WezTerm](terminal/tinted/jackie-brown/wezterm.toml) |
| Japanesque | `japanesque` | Dark | [desktop](previews/tinted/japanesque-desktop.svg) · [terminal](previews/tinted/japanesque-terminal.svg) | [Windows Terminal](terminal/tinted/japanesque/windows-terminal.json) · [iTerm2](terminal/tinted/japanesque/iterm2.itermcolors) · [Ghostty](terminal/tinted/japanesque/ghostty) · [kitty](terminal/tinted/japanesque/kitty.conf) · [Alacritty](terminal/tinted/japanesque/alacritty.toml) · [WezTerm](terminal/tinted/japanesque/wezterm.toml) |
| Jellybeans | `jellybeans` | Dark | [desktop](previews/tinted/jellybeans-desktop.svg) · [terminal](previews/tinted/jellybeans-terminal.svg) | [Windows Terminal](terminal/tinted/jellybeans/windows-terminal.json) · [iTerm2](terminal/tinted/jellybeans/iterm2.itermcolors) · [Ghostty](terminal/tinted/jellybeans/ghostty) · [kitty](terminal/tinted/jellybeans/kitty.conf) · [Alacritty](terminal/tinted/jellybeans/alacritty.toml) · [WezTerm](terminal/tinted/jellybeans/wezterm.toml) |
| Kanagawa Dragon | `kanagawa-dragon` | Dark | [desktop](previews/tinted/kanagawa-dragon-desktop.svg) · [terminal](previews/tinted/kanagawa-dragon-terminal.svg) | [Windows Terminal](terminal/tinted/kanagawa-dragon/windows-terminal.json) · [iTerm2](terminal/tinted/kanagawa-dragon/iterm2.itermcolors) · [Ghostty](terminal/tinted/kanagawa-dragon/ghostty) · [kitty](terminal/tinted/kanagawa-dragon/kitty.conf) · [Alacritty](terminal/tinted/kanagawa-dragon/alacritty.toml) · [WezTerm](terminal/tinted/kanagawa-dragon/wezterm.toml) |
| Kimber | `kimber` | Dark | [desktop](previews/tinted/kimber-desktop.svg) · [terminal](previews/tinted/kimber-terminal.svg) | [Windows Terminal](terminal/tinted/kimber/windows-terminal.json) · [iTerm2](terminal/tinted/kimber/iterm2.itermcolors) · [Ghostty](terminal/tinted/kimber/ghostty) · [kitty](terminal/tinted/kimber/kitty.conf) · [Alacritty](terminal/tinted/kimber/alacritty.toml) · [WezTerm](terminal/tinted/kimber/wezterm.toml) |
| Kissa Latte | `kissa-latte` | Light | [desktop](previews/tinted/kissa-latte-desktop.svg) · [terminal](previews/tinted/kissa-latte-terminal.svg) | [Windows Terminal](terminal/tinted/kissa-latte/windows-terminal.json) · [iTerm2](terminal/tinted/kissa-latte/iterm2.itermcolors) · [Ghostty](terminal/tinted/kissa-latte/ghostty) · [kitty](terminal/tinted/kissa-latte/kitty.conf) · [Alacritty](terminal/tinted/kissa-latte/alacritty.toml) · [WezTerm](terminal/tinted/kissa-latte/wezterm.toml) |
| Kissa Macchiato | `kissa-macchiato` | Dark | [desktop](previews/tinted/kissa-macchiato-desktop.svg) · [terminal](previews/tinted/kissa-macchiato-terminal.svg) | [Windows Terminal](terminal/tinted/kissa-macchiato/windows-terminal.json) · [iTerm2](terminal/tinted/kissa-macchiato/iterm2.itermcolors) · [Ghostty](terminal/tinted/kissa-macchiato/ghostty) · [kitty](terminal/tinted/kissa-macchiato/kitty.conf) · [Alacritty](terminal/tinted/kissa-macchiato/alacritty.toml) · [WezTerm](terminal/tinted/kissa-macchiato/wezterm.toml) |
| Lab Fox | `lab-fox` | Dark | [desktop](previews/tinted/lab-fox-desktop.svg) · [terminal](previews/tinted/lab-fox-terminal.svg) | [Windows Terminal](terminal/tinted/lab-fox/windows-terminal.json) · [iTerm2](terminal/tinted/lab-fox/iterm2.itermcolors) · [Ghostty](terminal/tinted/lab-fox/ghostty) · [kitty](terminal/tinted/lab-fox/kitty.conf) · [Alacritty](terminal/tinted/lab-fox/alacritty.toml) · [WezTerm](terminal/tinted/lab-fox/wezterm.toml) |
| Lahabana | `lahabana` | Dark | [desktop](previews/tinted/lahabana-desktop.svg) · [terminal](previews/tinted/lahabana-terminal.svg) | [Windows Terminal](terminal/tinted/lahabana/windows-terminal.json) · [iTerm2](terminal/tinted/lahabana/iterm2.itermcolors) · [Ghostty](terminal/tinted/lahabana/ghostty) · [kitty](terminal/tinted/lahabana/kitty.conf) · [Alacritty](terminal/tinted/lahabana/alacritty.toml) · [WezTerm](terminal/tinted/lahabana/wezterm.toml) |
| Laser | `laser` | Dark | [desktop](previews/tinted/laser-desktop.svg) · [terminal](previews/tinted/laser-terminal.svg) | [Windows Terminal](terminal/tinted/laser/windows-terminal.json) · [iTerm2](terminal/tinted/laser/iterm2.itermcolors) · [Ghostty](terminal/tinted/laser/ghostty) · [kitty](terminal/tinted/laser/kitty.conf) · [Alacritty](terminal/tinted/laser/alacritty.toml) · [WezTerm](terminal/tinted/laser/wezterm.toml) |
| Lichen Chartreuse Dark | `lichen-chartreuse-dark` | Dark | [desktop](previews/tinted/lichen-chartreuse-dark-desktop.svg) · [terminal](previews/tinted/lichen-chartreuse-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lichen-chartreuse-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lichen-chartreuse-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lichen-chartreuse-dark/ghostty) · [kitty](terminal/tinted/lichen-chartreuse-dark/kitty.conf) · [Alacritty](terminal/tinted/lichen-chartreuse-dark/alacritty.toml) · [WezTerm](terminal/tinted/lichen-chartreuse-dark/wezterm.toml) |
| Lichen Chartreuse Light | `lichen-chartreuse-light` | Light | [desktop](previews/tinted/lichen-chartreuse-light-desktop.svg) · [terminal](previews/tinted/lichen-chartreuse-light-terminal.svg) | [Windows Terminal](terminal/tinted/lichen-chartreuse-light/windows-terminal.json) · [iTerm2](terminal/tinted/lichen-chartreuse-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lichen-chartreuse-light/ghostty) · [kitty](terminal/tinted/lichen-chartreuse-light/kitty.conf) · [Alacritty](terminal/tinted/lichen-chartreuse-light/alacritty.toml) · [WezTerm](terminal/tinted/lichen-chartreuse-light/wezterm.toml) |
| linux-vt | `linux-vt` | Dark | [desktop](previews/tinted/linux-vt-desktop.svg) · [terminal](previews/tinted/linux-vt-terminal.svg) | [Windows Terminal](terminal/tinted/linux-vt/windows-terminal.json) · [iTerm2](terminal/tinted/linux-vt/iterm2.itermcolors) · [Ghostty](terminal/tinted/linux-vt/ghostty) · [kitty](terminal/tinted/linux-vt/kitty.conf) · [Alacritty](terminal/tinted/linux-vt/alacritty.toml) · [WezTerm](terminal/tinted/linux-vt/wezterm.toml) |
| London | `london` | Light | [desktop](previews/tinted/london-desktop.svg) · [terminal](previews/tinted/london-terminal.svg) | [Windows Terminal](terminal/tinted/london/windows-terminal.json) · [iTerm2](terminal/tinted/london/iterm2.itermcolors) · [Ghostty](terminal/tinted/london/ghostty) · [kitty](terminal/tinted/london/kitty.conf) · [Alacritty](terminal/tinted/london/alacritty.toml) · [WezTerm](terminal/tinted/london/wezterm.toml) |
| Lovelace | `lovelace` | Dark | [desktop](previews/tinted/lovelace-desktop.svg) · [terminal](previews/tinted/lovelace-terminal.svg) | [Windows Terminal](terminal/tinted/lovelace/windows-terminal.json) · [iTerm2](terminal/tinted/lovelace/iterm2.itermcolors) · [Ghostty](terminal/tinted/lovelace/ghostty) · [kitty](terminal/tinted/lovelace/kitty.conf) · [Alacritty](terminal/tinted/lovelace/alacritty.toml) · [WezTerm](terminal/tinted/lovelace/wezterm.toml) |
| Lumina Aurora Dark | `lumina-aurora-dark` | Dark | [desktop](previews/tinted/lumina-aurora-dark-desktop.svg) · [terminal](previews/tinted/lumina-aurora-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-aurora-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-aurora-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-aurora-dark/ghostty) · [kitty](terminal/tinted/lumina-aurora-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-aurora-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-aurora-dark/wezterm.toml) |
| Lumina Aurora Light | `lumina-aurora-light` | Light | [desktop](previews/tinted/lumina-aurora-light-desktop.svg) · [terminal](previews/tinted/lumina-aurora-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-aurora-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-aurora-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-aurora-light/ghostty) · [kitty](terminal/tinted/lumina-aurora-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-aurora-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-aurora-light/wezterm.toml) |
| Lumina Canopy Dark | `lumina-canopy-dark` | Dark | [desktop](previews/tinted/lumina-canopy-dark-desktop.svg) · [terminal](previews/tinted/lumina-canopy-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-canopy-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-canopy-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-canopy-dark/ghostty) · [kitty](terminal/tinted/lumina-canopy-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-canopy-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-canopy-dark/wezterm.toml) |
| Lumina Canopy Light | `lumina-canopy-light` | Light | [desktop](previews/tinted/lumina-canopy-light-desktop.svg) · [terminal](previews/tinted/lumina-canopy-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-canopy-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-canopy-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-canopy-light/ghostty) · [kitty](terminal/tinted/lumina-canopy-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-canopy-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-canopy-light/wezterm.toml) |
| Lumina Cherenkov Dark | `lumina-cherenkov-dark` | Dark | [desktop](previews/tinted/lumina-cherenkov-dark-desktop.svg) · [terminal](previews/tinted/lumina-cherenkov-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-cherenkov-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-cherenkov-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-cherenkov-dark/ghostty) · [kitty](terminal/tinted/lumina-cherenkov-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-cherenkov-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-cherenkov-dark/wezterm.toml) |
| Lumina Cherenkov Light | `lumina-cherenkov-light` | Light | [desktop](previews/tinted/lumina-cherenkov-light-desktop.svg) · [terminal](previews/tinted/lumina-cherenkov-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-cherenkov-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-cherenkov-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-cherenkov-light/ghostty) · [kitty](terminal/tinted/lumina-cherenkov-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-cherenkov-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-cherenkov-light/wezterm.toml) |
| Lumina Dusk Dark | `lumina-dusk-dark` | Dark | [desktop](previews/tinted/lumina-dusk-dark-desktop.svg) · [terminal](previews/tinted/lumina-dusk-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-dusk-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-dusk-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-dusk-dark/ghostty) · [kitty](terminal/tinted/lumina-dusk-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-dusk-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-dusk-dark/wezterm.toml) |
| Lumina Dusk Light | `lumina-dusk-light` | Light | [desktop](previews/tinted/lumina-dusk-light-desktop.svg) · [terminal](previews/tinted/lumina-dusk-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-dusk-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-dusk-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-dusk-light/ghostty) · [kitty](terminal/tinted/lumina-dusk-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-dusk-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-dusk-light/wezterm.toml) |
| Lumina Ember Dark | `lumina-ember-dark` | Dark | [desktop](previews/tinted/lumina-ember-dark-desktop.svg) · [terminal](previews/tinted/lumina-ember-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-ember-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-ember-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-ember-dark/ghostty) · [kitty](terminal/tinted/lumina-ember-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-ember-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-ember-dark/wezterm.toml) |
| Lumina Ember Light | `lumina-ember-light` | Light | [desktop](previews/tinted/lumina-ember-light-desktop.svg) · [terminal](previews/tinted/lumina-ember-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-ember-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-ember-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-ember-light/ghostty) · [kitty](terminal/tinted/lumina-ember-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-ember-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-ember-light/wezterm.toml) |
| Lumina Espresso Light | `lumina-espresso-light` | Light | [desktop](previews/tinted/lumina-espresso-light-desktop.svg) · [terminal](previews/tinted/lumina-espresso-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-espresso-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-espresso-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-espresso-light/ghostty) · [kitty](terminal/tinted/lumina-espresso-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-espresso-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-espresso-light/wezterm.toml) |
| Lumina Harbor Light | `lumina-harbor-light` | Light | [desktop](previews/tinted/lumina-harbor-light-desktop.svg) · [terminal](previews/tinted/lumina-harbor-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-harbor-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-harbor-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-harbor-light/ghostty) · [kitty](terminal/tinted/lumina-harbor-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-harbor-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-harbor-light/wezterm.toml) |
| Lumina Lagoon Light | `lumina-lagoon-light` | Light | [desktop](previews/tinted/lumina-lagoon-light-desktop.svg) · [terminal](previews/tinted/lumina-lagoon-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-lagoon-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-lagoon-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-lagoon-light/ghostty) · [kitty](terminal/tinted/lumina-lagoon-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-lagoon-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-lagoon-light/wezterm.toml) |
| Lumina Nebula Dark | `lumina-nebula-dark` | Dark | [desktop](previews/tinted/lumina-nebula-dark-desktop.svg) · [terminal](previews/tinted/lumina-nebula-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-nebula-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-nebula-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-nebula-dark/ghostty) · [kitty](terminal/tinted/lumina-nebula-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-nebula-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-nebula-dark/wezterm.toml) |
| Lumina Nebula Light | `lumina-nebula-light` | Light | [desktop](previews/tinted/lumina-nebula-light-desktop.svg) · [terminal](previews/tinted/lumina-nebula-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-nebula-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-nebula-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-nebula-light/ghostty) · [kitty](terminal/tinted/lumina-nebula-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-nebula-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-nebula-light/wezterm.toml) |
| Lumina Olive Dark | `lumina-olive-dark` | Dark | [desktop](previews/tinted/lumina-olive-dark-desktop.svg) · [terminal](previews/tinted/lumina-olive-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-olive-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-olive-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-olive-dark/ghostty) · [kitty](terminal/tinted/lumina-olive-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-olive-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-olive-dark/wezterm.toml) |
| Lumina Oxblood Dark | `lumina-oxblood-dark` | Dark | [desktop](previews/tinted/lumina-oxblood-dark-desktop.svg) · [terminal](previews/tinted/lumina-oxblood-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-oxblood-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-oxblood-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-oxblood-dark/ghostty) · [kitty](terminal/tinted/lumina-oxblood-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-oxblood-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-oxblood-dark/wezterm.toml) |
| Lumina Oxblood Light | `lumina-oxblood-light` | Light | [desktop](previews/tinted/lumina-oxblood-light-desktop.svg) · [terminal](previews/tinted/lumina-oxblood-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-oxblood-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-oxblood-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-oxblood-light/ghostty) · [kitty](terminal/tinted/lumina-oxblood-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-oxblood-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-oxblood-light/wezterm.toml) |
| Lumina Parchment Dark | `lumina-parchment-dark` | Dark | [desktop](previews/tinted/lumina-parchment-dark-desktop.svg) · [terminal](previews/tinted/lumina-parchment-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-parchment-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-parchment-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-parchment-dark/ghostty) · [kitty](terminal/tinted/lumina-parchment-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-parchment-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-parchment-dark/wezterm.toml) |
| Lumina Polaire Light | `lumina-polaire-light` | Light | [desktop](previews/tinted/lumina-polaire-light-desktop.svg) · [terminal](previews/tinted/lumina-polaire-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-polaire-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-polaire-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-polaire-light/ghostty) · [kitty](terminal/tinted/lumina-polaire-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-polaire-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-polaire-light/wezterm.toml) |
| Lumina Quartz Dark | `lumina-quartz-dark` | Dark | [desktop](previews/tinted/lumina-quartz-dark-desktop.svg) · [terminal](previews/tinted/lumina-quartz-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-quartz-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-quartz-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-quartz-dark/ghostty) · [kitty](terminal/tinted/lumina-quartz-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-quartz-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-quartz-dark/wezterm.toml) |
| Lumina Quartz Light | `lumina-quartz-light` | Light | [desktop](previews/tinted/lumina-quartz-light-desktop.svg) · [terminal](previews/tinted/lumina-quartz-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-quartz-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-quartz-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-quartz-light/ghostty) · [kitty](terminal/tinted/lumina-quartz-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-quartz-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-quartz-light/wezterm.toml) |
| Lumina Rayleigh Dark | `lumina-rayleigh-dark` | Dark | [desktop](previews/tinted/lumina-rayleigh-dark-desktop.svg) · [terminal](previews/tinted/lumina-rayleigh-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-rayleigh-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-rayleigh-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-rayleigh-dark/ghostty) · [kitty](terminal/tinted/lumina-rayleigh-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-rayleigh-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-rayleigh-dark/wezterm.toml) |
| Lumina Vitrail Dark | `lumina-vitrail-dark` | Dark | [desktop](previews/tinted/lumina-vitrail-dark-desktop.svg) · [terminal](previews/tinted/lumina-vitrail-dark-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-vitrail-dark/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-vitrail-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-vitrail-dark/ghostty) · [kitty](terminal/tinted/lumina-vitrail-dark/kitty.conf) · [Alacritty](terminal/tinted/lumina-vitrail-dark/alacritty.toml) · [WezTerm](terminal/tinted/lumina-vitrail-dark/wezterm.toml) |
| Lumina Vitrail Light | `lumina-vitrail-light` | Light | [desktop](previews/tinted/lumina-vitrail-light-desktop.svg) · [terminal](previews/tinted/lumina-vitrail-light-terminal.svg) | [Windows Terminal](terminal/tinted/lumina-vitrail-light/windows-terminal.json) · [iTerm2](terminal/tinted/lumina-vitrail-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/lumina-vitrail-light/ghostty) · [kitty](terminal/tinted/lumina-vitrail-light/kitty.conf) · [Alacritty](terminal/tinted/lumina-vitrail-light/alacritty.toml) · [WezTerm](terminal/tinted/lumina-vitrail-light/wezterm.toml) |
| Macintosh | `macintosh` | Dark | [desktop](previews/tinted/macintosh-desktop.svg) · [terminal](previews/tinted/macintosh-terminal.svg) | [Windows Terminal](terminal/tinted/macintosh/windows-terminal.json) · [iTerm2](terminal/tinted/macintosh/iterm2.itermcolors) · [Ghostty](terminal/tinted/macintosh/ghostty) · [kitty](terminal/tinted/macintosh/kitty.conf) · [Alacritty](terminal/tinted/macintosh/alacritty.toml) · [WezTerm](terminal/tinted/macintosh/wezterm.toml) |
| Madrid | `madrid` | Light | [desktop](previews/tinted/madrid-desktop.svg) · [terminal](previews/tinted/madrid-terminal.svg) | [Windows Terminal](terminal/tinted/madrid/windows-terminal.json) · [iTerm2](terminal/tinted/madrid/iterm2.itermcolors) · [Ghostty](terminal/tinted/madrid/ghostty) · [kitty](terminal/tinted/madrid/kitty.conf) · [Alacritty](terminal/tinted/madrid/alacritty.toml) · [WezTerm](terminal/tinted/madrid/wezterm.toml) |
| Materia | `materia` | Dark | [desktop](previews/tinted/materia-desktop.svg) · [terminal](previews/tinted/materia-terminal.svg) | [Windows Terminal](terminal/tinted/materia/windows-terminal.json) · [iTerm2](terminal/tinted/materia/iterm2.itermcolors) · [Ghostty](terminal/tinted/materia/ghostty) · [kitty](terminal/tinted/materia/kitty.conf) · [Alacritty](terminal/tinted/materia/alacritty.toml) · [WezTerm](terminal/tinted/materia/wezterm.toml) |
| Material Dark | `material-dark` | Dark | [desktop](previews/tinted/material-dark-desktop.svg) · [terminal](previews/tinted/material-dark-terminal.svg) | [Windows Terminal](terminal/tinted/material-dark/windows-terminal.json) · [iTerm2](terminal/tinted/material-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/material-dark/ghostty) · [kitty](terminal/tinted/material-dark/kitty.conf) · [Alacritty](terminal/tinted/material-dark/alacritty.toml) · [WezTerm](terminal/tinted/material-dark/wezterm.toml) |
| Material Darker | `material-darker` | Dark | [desktop](previews/tinted/material-darker-desktop.svg) · [terminal](previews/tinted/material-darker-terminal.svg) | [Windows Terminal](terminal/tinted/material-darker/windows-terminal.json) · [iTerm2](terminal/tinted/material-darker/iterm2.itermcolors) · [Ghostty](terminal/tinted/material-darker/ghostty) · [kitty](terminal/tinted/material-darker/kitty.conf) · [Alacritty](terminal/tinted/material-darker/alacritty.toml) · [WezTerm](terminal/tinted/material-darker/wezterm.toml) |
| Mathias | `mathias` | Dark | [desktop](previews/tinted/mathias-desktop.svg) · [terminal](previews/tinted/mathias-terminal.svg) | [Windows Terminal](terminal/tinted/mathias/windows-terminal.json) · [iTerm2](terminal/tinted/mathias/iterm2.itermcolors) · [Ghostty](terminal/tinted/mathias/ghostty) · [kitty](terminal/tinted/mathias/kitty.conf) · [Alacritty](terminal/tinted/mathias/alacritty.toml) · [WezTerm](terminal/tinted/mathias/wezterm.toml) |
| Measured Dark | `measured-dark` | Dark | [desktop](previews/tinted/measured-dark-desktop.svg) · [terminal](previews/tinted/measured-dark-terminal.svg) | [Windows Terminal](terminal/tinted/measured-dark/windows-terminal.json) · [iTerm2](terminal/tinted/measured-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/measured-dark/ghostty) · [kitty](terminal/tinted/measured-dark/kitty.conf) · [Alacritty](terminal/tinted/measured-dark/alacritty.toml) · [WezTerm](terminal/tinted/measured-dark/wezterm.toml) |
| Measured Light | `measured-light` | Light | [desktop](previews/tinted/measured-light-desktop.svg) · [terminal](previews/tinted/measured-light-terminal.svg) | [Windows Terminal](terminal/tinted/measured-light/windows-terminal.json) · [iTerm2](terminal/tinted/measured-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/measured-light/ghostty) · [kitty](terminal/tinted/measured-light/kitty.conf) · [Alacritty](terminal/tinted/measured-light/alacritty.toml) · [WezTerm](terminal/tinted/measured-light/wezterm.toml) |
| Medallion | `medallion` | Dark | [desktop](previews/tinted/medallion-desktop.svg) · [terminal](previews/tinted/medallion-terminal.svg) | [Windows Terminal](terminal/tinted/medallion/windows-terminal.json) · [iTerm2](terminal/tinted/medallion/iterm2.itermcolors) · [Ghostty](terminal/tinted/medallion/ghostty) · [kitty](terminal/tinted/medallion/kitty.conf) · [Alacritty](terminal/tinted/medallion/alacritty.toml) · [WezTerm](terminal/tinted/medallion/wezterm.toml) |
| Mellow Purple | `mellow-purple` | Dark | [desktop](previews/tinted/mellow-purple-desktop.svg) · [terminal](previews/tinted/mellow-purple-terminal.svg) | [Windows Terminal](terminal/tinted/mellow-purple/windows-terminal.json) · [iTerm2](terminal/tinted/mellow-purple/iterm2.itermcolors) · [Ghostty](terminal/tinted/mellow-purple/ghostty) · [kitty](terminal/tinted/mellow-purple/kitty.conf) · [Alacritty](terminal/tinted/mellow-purple/alacritty.toml) · [WezTerm](terminal/tinted/mellow-purple/wezterm.toml) |
| Mexico Light | `mexico-light` | Light | [desktop](previews/tinted/mexico-light-desktop.svg) · [terminal](previews/tinted/mexico-light-terminal.svg) | [Windows Terminal](terminal/tinted/mexico-light/windows-terminal.json) · [iTerm2](terminal/tinted/mexico-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/mexico-light/ghostty) · [kitty](terminal/tinted/mexico-light/kitty.conf) · [Alacritty](terminal/tinted/mexico-light/alacritty.toml) · [WezTerm](terminal/tinted/mexico-light/wezterm.toml) |
| Mezcal | `mezcal` | Dark | [desktop](previews/tinted/mezcal-desktop.svg) · [terminal](previews/tinted/mezcal-terminal.svg) | [Windows Terminal](terminal/tinted/mezcal/windows-terminal.json) · [iTerm2](terminal/tinted/mezcal/iterm2.itermcolors) · [Ghostty](terminal/tinted/mezcal/ghostty) · [kitty](terminal/tinted/mezcal/kitty.conf) · [Alacritty](terminal/tinted/mezcal/alacritty.toml) · [WezTerm](terminal/tinted/mezcal/wezterm.toml) |
| Miami | `miami` | Dark | [desktop](previews/tinted/miami-desktop.svg) · [terminal](previews/tinted/miami-terminal.svg) | [Windows Terminal](terminal/tinted/miami/windows-terminal.json) · [iTerm2](terminal/tinted/miami/iterm2.itermcolors) · [Ghostty](terminal/tinted/miami/ghostty) · [kitty](terminal/tinted/miami/kitty.conf) · [Alacritty](terminal/tinted/miami/alacritty.toml) · [WezTerm](terminal/tinted/miami/wezterm.toml) |
| Misterioso | `misterioso` | Dark | [desktop](previews/tinted/misterioso-desktop.svg) · [terminal](previews/tinted/misterioso-terminal.svg) | [Windows Terminal](terminal/tinted/misterioso/windows-terminal.json) · [iTerm2](terminal/tinted/misterioso/iterm2.itermcolors) · [Ghostty](terminal/tinted/misterioso/ghostty) · [kitty](terminal/tinted/misterioso/kitty.conf) · [Alacritty](terminal/tinted/misterioso/alacritty.toml) · [WezTerm](terminal/tinted/misterioso/wezterm.toml) |
| Mocha | `mocha` | Dark | [desktop](previews/tinted/mocha-desktop.svg) · [terminal](previews/tinted/mocha-terminal.svg) | [Windows Terminal](terminal/tinted/mocha/windows-terminal.json) · [iTerm2](terminal/tinted/mocha/iterm2.itermcolors) · [Ghostty](terminal/tinted/mocha/ghostty) · [kitty](terminal/tinted/mocha/kitty.conf) · [Alacritty](terminal/tinted/mocha/alacritty.toml) · [WezTerm](terminal/tinted/mocha/wezterm.toml) |
| Molokai | `molokai` | Dark | [desktop](previews/tinted/molokai-desktop.svg) · [terminal](previews/tinted/molokai-terminal.svg) | [Windows Terminal](terminal/tinted/molokai/windows-terminal.json) · [iTerm2](terminal/tinted/molokai/iterm2.itermcolors) · [Ghostty](terminal/tinted/molokai/ghostty) · [kitty](terminal/tinted/molokai/kitty.conf) · [Alacritty](terminal/tinted/molokai/alacritty.toml) · [WezTerm](terminal/tinted/molokai/wezterm.toml) |
| Mona Lisa | `mona-lisa` | Dark | [desktop](previews/tinted/mona-lisa-desktop.svg) · [terminal](previews/tinted/mona-lisa-terminal.svg) | [Windows Terminal](terminal/tinted/mona-lisa/windows-terminal.json) · [iTerm2](terminal/tinted/mona-lisa/iterm2.itermcolors) · [Ghostty](terminal/tinted/mona-lisa/ghostty) · [kitty](terminal/tinted/mona-lisa/kitty.conf) · [Alacritty](terminal/tinted/mona-lisa/alacritty.toml) · [WezTerm](terminal/tinted/mona-lisa/wezterm.toml) |
| Monokai Vivid | `monokai-vivid` | Dark | [desktop](previews/tinted/monokai-vivid-desktop.svg) · [terminal](previews/tinted/monokai-vivid-terminal.svg) | [Windows Terminal](terminal/tinted/monokai-vivid/windows-terminal.json) · [iTerm2](terminal/tinted/monokai-vivid/iterm2.itermcolors) · [Ghostty](terminal/tinted/monokai-vivid/ghostty) · [kitty](terminal/tinted/monokai-vivid/kitty.conf) · [Alacritty](terminal/tinted/monokai-vivid/alacritty.toml) · [WezTerm](terminal/tinted/monokai-vivid/wezterm.toml) |
| Mountain | `mountain` | Dark | [desktop](previews/tinted/mountain-desktop.svg) · [terminal](previews/tinted/mountain-terminal.svg) | [Windows Terminal](terminal/tinted/mountain/windows-terminal.json) · [iTerm2](terminal/tinted/mountain/iterm2.itermcolors) · [Ghostty](terminal/tinted/mountain/ghostty) · [kitty](terminal/tinted/mountain/kitty.conf) · [Alacritty](terminal/tinted/mountain/alacritty.toml) · [WezTerm](terminal/tinted/mountain/wezterm.toml) |
| Neovim Dark | `neovim-dark` | Dark | [desktop](previews/tinted/neovim-dark-desktop.svg) · [terminal](previews/tinted/neovim-dark-terminal.svg) | [Windows Terminal](terminal/tinted/neovim-dark/windows-terminal.json) · [iTerm2](terminal/tinted/neovim-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/neovim-dark/ghostty) · [kitty](terminal/tinted/neovim-dark/kitty.conf) · [Alacritty](terminal/tinted/neovim-dark/alacritty.toml) · [WezTerm](terminal/tinted/neovim-dark/wezterm.toml) |
| Neovim Light | `neovim-light` | Light | [desktop](previews/tinted/neovim-light-desktop.svg) · [terminal](previews/tinted/neovim-light-terminal.svg) | [Windows Terminal](terminal/tinted/neovim-light/windows-terminal.json) · [iTerm2](terminal/tinted/neovim-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/neovim-light/ghostty) · [kitty](terminal/tinted/neovim-light/kitty.conf) · [Alacritty](terminal/tinted/neovim-light/alacritty.toml) · [WezTerm](terminal/tinted/neovim-light/wezterm.toml) |
| Night Owlish Light | `night-owlish-light` | Light | [desktop](previews/tinted/night-owlish-light-desktop.svg) · [terminal](previews/tinted/night-owlish-light-terminal.svg) | [Windows Terminal](terminal/tinted/night-owlish-light/windows-terminal.json) · [iTerm2](terminal/tinted/night-owlish-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/night-owlish-light/ghostty) · [kitty](terminal/tinted/night-owlish-light/kitty.conf) · [Alacritty](terminal/tinted/night-owlish-light/alacritty.toml) · [WezTerm](terminal/tinted/night-owlish-light/wezterm.toml) |
| nightfox | `nightfox` | Dark | [desktop](previews/tinted/nightfox-desktop.svg) · [terminal](previews/tinted/nightfox-terminal.svg) | [Windows Terminal](terminal/tinted/nightfox/windows-terminal.json) · [iTerm2](terminal/tinted/nightfox/iterm2.itermcolors) · [Ghostty](terminal/tinted/nightfox/ghostty) · [kitty](terminal/tinted/nightfox/kitty.conf) · [Alacritty](terminal/tinted/nightfox/alacritty.toml) · [WezTerm](terminal/tinted/nightfox/wezterm.toml) |
| Noche | `noche` | Dark | [desktop](previews/tinted/noche-desktop.svg) · [terminal](previews/tinted/noche-terminal.svg) | [Windows Terminal](terminal/tinted/noche/windows-terminal.json) · [iTerm2](terminal/tinted/noche/iterm2.itermcolors) · [Ghostty](terminal/tinted/noche/ghostty) · [kitty](terminal/tinted/noche/kitty.conf) · [Alacritty](terminal/tinted/noche/alacritty.toml) · [WezTerm](terminal/tinted/noche/wezterm.toml) |
| Nocturnal Winter | `nocturnal-winter` | Dark | [desktop](previews/tinted/nocturnal-winter-desktop.svg) · [terminal](previews/tinted/nocturnal-winter-terminal.svg) | [Windows Terminal](terminal/tinted/nocturnal-winter/windows-terminal.json) · [iTerm2](terminal/tinted/nocturnal-winter/iterm2.itermcolors) · [Ghostty](terminal/tinted/nocturnal-winter/ghostty) · [kitty](terminal/tinted/nocturnal-winter/kitty.conf) · [Alacritty](terminal/tinted/nocturnal-winter/alacritty.toml) · [WezTerm](terminal/tinted/nocturnal-winter/wezterm.toml) |
| Nord Light | `nord-light` | Light | [desktop](previews/tinted/nord-light-desktop.svg) · [terminal](previews/tinted/nord-light-terminal.svg) | [Windows Terminal](terminal/tinted/nord-light/windows-terminal.json) · [iTerm2](terminal/tinted/nord-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/nord-light/ghostty) · [kitty](terminal/tinted/nord-light/kitty.conf) · [Alacritty](terminal/tinted/nord-light/alacritty.toml) · [WezTerm](terminal/tinted/nord-light/wezterm.toml) |
| Ocote | `ocote` | Dark | [desktop](previews/tinted/ocote-desktop.svg) · [terminal](previews/tinted/ocote-terminal.svg) | [Windows Terminal](terminal/tinted/ocote/windows-terminal.json) · [iTerm2](terminal/tinted/ocote/iterm2.itermcolors) · [Ghostty](terminal/tinted/ocote/ghostty) · [kitty](terminal/tinted/ocote/kitty.conf) · [Alacritty](terminal/tinted/ocote/alacritty.toml) · [WezTerm](terminal/tinted/ocote/wezterm.toml) |
| One Black | `one-black` | Dark | [desktop](previews/tinted/one-black-desktop.svg) · [terminal](previews/tinted/one-black-terminal.svg) | [Windows Terminal](terminal/tinted/one-black/windows-terminal.json) · [iTerm2](terminal/tinted/one-black/iterm2.itermcolors) · [Ghostty](terminal/tinted/one-black/ghostty) · [kitty](terminal/tinted/one-black/kitty.conf) · [Alacritty](terminal/tinted/one-black/alacritty.toml) · [WezTerm](terminal/tinted/one-black/wezterm.toml) |
| One Half Light | `one-half-light` | Dark | [desktop](previews/tinted/one-half-light-desktop.svg) · [terminal](previews/tinted/one-half-light-terminal.svg) | [Windows Terminal](terminal/tinted/one-half-light/windows-terminal.json) · [iTerm2](terminal/tinted/one-half-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/one-half-light/ghostty) · [kitty](terminal/tinted/one-half-light/kitty.conf) · [Alacritty](terminal/tinted/one-half-light/alacritty.toml) · [WezTerm](terminal/tinted/one-half-light/wezterm.toml) |
| One Light | `one-light` | Light | [desktop](previews/tinted/one-light-desktop.svg) · [terminal](previews/tinted/one-light-terminal.svg) | [Windows Terminal](terminal/tinted/one-light/windows-terminal.json) · [iTerm2](terminal/tinted/one-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/one-light/ghostty) · [kitty](terminal/tinted/one-light/kitty.conf) · [Alacritty](terminal/tinted/one-light/alacritty.toml) · [WezTerm](terminal/tinted/one-light/wezterm.toml) |
| OneDark Dark | `onedark-dark` | Dark | [desktop](previews/tinted/onedark-dark-desktop.svg) · [terminal](previews/tinted/onedark-dark-terminal.svg) | [Windows Terminal](terminal/tinted/onedark-dark/windows-terminal.json) · [iTerm2](terminal/tinted/onedark-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/onedark-dark/ghostty) · [kitty](terminal/tinted/onedark-dark/kitty.conf) · [Alacritty](terminal/tinted/onedark-dark/alacritty.toml) · [WezTerm](terminal/tinted/onedark-dark/wezterm.toml) |
| Outrun Dark | `outrun-dark` | Dark | [desktop](previews/tinted/outrun-dark-desktop.svg) · [terminal](previews/tinted/outrun-dark-terminal.svg) | [Windows Terminal](terminal/tinted/outrun-dark/windows-terminal.json) · [iTerm2](terminal/tinted/outrun-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/outrun-dark/ghostty) · [kitty](terminal/tinted/outrun-dark/kitty.conf) · [Alacritty](terminal/tinted/outrun-dark/alacritty.toml) · [WezTerm](terminal/tinted/outrun-dark/wezterm.toml) |
| Oxocarbon Dark | `oxocarbon-dark` | Dark | [desktop](previews/tinted/oxocarbon-dark-desktop.svg) · [terminal](previews/tinted/oxocarbon-dark-terminal.svg) | [Windows Terminal](terminal/tinted/oxocarbon-dark/windows-terminal.json) · [iTerm2](terminal/tinted/oxocarbon-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/oxocarbon-dark/ghostty) · [kitty](terminal/tinted/oxocarbon-dark/kitty.conf) · [Alacritty](terminal/tinted/oxocarbon-dark/alacritty.toml) · [WezTerm](terminal/tinted/oxocarbon-dark/wezterm.toml) |
| Oxocarbon Light | `oxocarbon-light` | Light | [desktop](previews/tinted/oxocarbon-light-desktop.svg) · [terminal](previews/tinted/oxocarbon-light-terminal.svg) | [Windows Terminal](terminal/tinted/oxocarbon-light/windows-terminal.json) · [iTerm2](terminal/tinted/oxocarbon-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/oxocarbon-light/ghostty) · [kitty](terminal/tinted/oxocarbon-light/kitty.conf) · [Alacritty](terminal/tinted/oxocarbon-light/alacritty.toml) · [WezTerm](terminal/tinted/oxocarbon-light/wezterm.toml) |
| Papel | `papel` | Light | [desktop](previews/tinted/papel-desktop.svg) · [terminal](previews/tinted/papel-terminal.svg) | [Windows Terminal](terminal/tinted/papel/windows-terminal.json) · [iTerm2](terminal/tinted/papel/iterm2.itermcolors) · [Ghostty](terminal/tinted/papel/ghostty) · [kitty](terminal/tinted/papel/kitty.conf) · [Alacritty](terminal/tinted/papel/alacritty.toml) · [WezTerm](terminal/tinted/papel/wezterm.toml) |
| PaperColor Dark | `papercolor-dark` | Dark | [desktop](previews/tinted/papercolor-dark-desktop.svg) · [terminal](previews/tinted/papercolor-dark-terminal.svg) | [Windows Terminal](terminal/tinted/papercolor-dark/windows-terminal.json) · [iTerm2](terminal/tinted/papercolor-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/papercolor-dark/ghostty) · [kitty](terminal/tinted/papercolor-dark/kitty.conf) · [Alacritty](terminal/tinted/papercolor-dark/alacritty.toml) · [WezTerm](terminal/tinted/papercolor-dark/wezterm.toml) |
| PaperColor Light | `papercolor-light` | Light | [desktop](previews/tinted/papercolor-light-desktop.svg) · [terminal](previews/tinted/papercolor-light-terminal.svg) | [Windows Terminal](terminal/tinted/papercolor-light/windows-terminal.json) · [iTerm2](terminal/tinted/papercolor-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/papercolor-light/ghostty) · [kitty](terminal/tinted/papercolor-light/kitty.conf) · [Alacritty](terminal/tinted/papercolor-light/alacritty.toml) · [WezTerm](terminal/tinted/papercolor-light/wezterm.toml) |
| Paris | `paris` | Dark | [desktop](previews/tinted/paris-desktop.svg) · [terminal](previews/tinted/paris-terminal.svg) | [Windows Terminal](terminal/tinted/paris/windows-terminal.json) · [iTerm2](terminal/tinted/paris/iterm2.itermcolors) · [Ghostty](terminal/tinted/paris/ghostty) · [kitty](terminal/tinted/paris/kitty.conf) · [Alacritty](terminal/tinted/paris/alacritty.toml) · [WezTerm](terminal/tinted/paris/wezterm.toml) |
| Pasque | `pasque` | Dark | [desktop](previews/tinted/pasque-desktop.svg) · [terminal](previews/tinted/pasque-terminal.svg) | [Windows Terminal](terminal/tinted/pasque/windows-terminal.json) · [iTerm2](terminal/tinted/pasque/iterm2.itermcolors) · [Ghostty](terminal/tinted/pasque/ghostty) · [kitty](terminal/tinted/pasque/kitty.conf) · [Alacritty](terminal/tinted/pasque/alacritty.toml) · [WezTerm](terminal/tinted/pasque/wezterm.toml) |
| Pastelón de Amarillos | `pastelon-de-amarillos` | Light | [desktop](previews/tinted/pastelon-de-amarillos-desktop.svg) · [terminal](previews/tinted/pastelon-de-amarillos-terminal.svg) | [Windows Terminal](terminal/tinted/pastelon-de-amarillos/windows-terminal.json) · [iTerm2](terminal/tinted/pastelon-de-amarillos/iterm2.itermcolors) · [Ghostty](terminal/tinted/pastelon-de-amarillos/ghostty) · [kitty](terminal/tinted/pastelon-de-amarillos/kitty.conf) · [Alacritty](terminal/tinted/pastelon-de-amarillos/alacritty.toml) · [WezTerm](terminal/tinted/pastelon-de-amarillos/wezterm.toml) |
| Pastelón de Amarillos Dark | `pastelon-de-amarillos-dark` | Dark | [desktop](previews/tinted/pastelon-de-amarillos-dark-desktop.svg) · [terminal](previews/tinted/pastelon-de-amarillos-dark-terminal.svg) | [Windows Terminal](terminal/tinted/pastelon-de-amarillos-dark/windows-terminal.json) · [iTerm2](terminal/tinted/pastelon-de-amarillos-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/pastelon-de-amarillos-dark/ghostty) · [kitty](terminal/tinted/pastelon-de-amarillos-dark/kitty.conf) · [Alacritty](terminal/tinted/pastelon-de-amarillos-dark/alacritty.toml) · [WezTerm](terminal/tinted/pastelon-de-amarillos-dark/wezterm.toml) |
| Paul Millr | `paul-millr` | Dark | [desktop](previews/tinted/paul-millr-desktop.svg) · [terminal](previews/tinted/paul-millr-terminal.svg) | [Windows Terminal](terminal/tinted/paul-millr/windows-terminal.json) · [iTerm2](terminal/tinted/paul-millr/iterm2.itermcolors) · [Ghostty](terminal/tinted/paul-millr/ghostty) · [kitty](terminal/tinted/paul-millr/kitty.conf) · [Alacritty](terminal/tinted/paul-millr/alacritty.toml) · [WezTerm](terminal/tinted/paul-millr/wezterm.toml) |
| Pencil Dark | `pencil-dark` | Dark | [desktop](previews/tinted/pencil-dark-desktop.svg) · [terminal](previews/tinted/pencil-dark-terminal.svg) | [Windows Terminal](terminal/tinted/pencil-dark/windows-terminal.json) · [iTerm2](terminal/tinted/pencil-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/pencil-dark/ghostty) · [kitty](terminal/tinted/pencil-dark/kitty.conf) · [Alacritty](terminal/tinted/pencil-dark/alacritty.toml) · [WezTerm](terminal/tinted/pencil-dark/wezterm.toml) |
| Penumbra Dark | `penumbra-dark` | Dark | [desktop](previews/tinted/penumbra-dark-desktop.svg) · [terminal](previews/tinted/penumbra-dark-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-dark/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-dark/ghostty) · [kitty](terminal/tinted/penumbra-dark/kitty.conf) · [Alacritty](terminal/tinted/penumbra-dark/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-dark/wezterm.toml) |
| Penumbra Dark Contrast Plus | `penumbra-dark-contrast-plus` | Dark | [desktop](previews/tinted/penumbra-dark-contrast-plus-desktop.svg) · [terminal](previews/tinted/penumbra-dark-contrast-plus-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-dark-contrast-plus/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-dark-contrast-plus/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-dark-contrast-plus/ghostty) · [kitty](terminal/tinted/penumbra-dark-contrast-plus/kitty.conf) · [Alacritty](terminal/tinted/penumbra-dark-contrast-plus/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-dark-contrast-plus/wezterm.toml) |
| Penumbra Dark Contrast Plus Plus | `penumbra-dark-contrast-plus-plus` | Dark | [desktop](previews/tinted/penumbra-dark-contrast-plus-plus-desktop.svg) · [terminal](previews/tinted/penumbra-dark-contrast-plus-plus-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-dark-contrast-plus-plus/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-dark-contrast-plus-plus/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-dark-contrast-plus-plus/ghostty) · [kitty](terminal/tinted/penumbra-dark-contrast-plus-plus/kitty.conf) · [Alacritty](terminal/tinted/penumbra-dark-contrast-plus-plus/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-dark-contrast-plus-plus/wezterm.toml) |
| Penumbra Light | `penumbra-light` | Light | [desktop](previews/tinted/penumbra-light-desktop.svg) · [terminal](previews/tinted/penumbra-light-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-light/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-light/ghostty) · [kitty](terminal/tinted/penumbra-light/kitty.conf) · [Alacritty](terminal/tinted/penumbra-light/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-light/wezterm.toml) |
| Penumbra Light Contrast Plus | `penumbra-light-contrast-plus` | Light | [desktop](previews/tinted/penumbra-light-contrast-plus-desktop.svg) · [terminal](previews/tinted/penumbra-light-contrast-plus-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-light-contrast-plus/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-light-contrast-plus/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-light-contrast-plus/ghostty) · [kitty](terminal/tinted/penumbra-light-contrast-plus/kitty.conf) · [Alacritty](terminal/tinted/penumbra-light-contrast-plus/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-light-contrast-plus/wezterm.toml) |
| Penumbra Light Contrast Plus Plus | `penumbra-light-contrast-plus-plus` | Light | [desktop](previews/tinted/penumbra-light-contrast-plus-plus-desktop.svg) · [terminal](previews/tinted/penumbra-light-contrast-plus-plus-terminal.svg) | [Windows Terminal](terminal/tinted/penumbra-light-contrast-plus-plus/windows-terminal.json) · [iTerm2](terminal/tinted/penumbra-light-contrast-plus-plus/iterm2.itermcolors) · [Ghostty](terminal/tinted/penumbra-light-contrast-plus-plus/ghostty) · [kitty](terminal/tinted/penumbra-light-contrast-plus-plus/kitty.conf) · [Alacritty](terminal/tinted/penumbra-light-contrast-plus-plus/alacritty.toml) · [WezTerm](terminal/tinted/penumbra-light-contrast-plus-plus/wezterm.toml) |
| PhD | `phd` | Dark | [desktop](previews/tinted/phd-desktop.svg) · [terminal](previews/tinted/phd-terminal.svg) | [Windows Terminal](terminal/tinted/phd/windows-terminal.json) · [iTerm2](terminal/tinted/phd/iterm2.itermcolors) · [Ghostty](terminal/tinted/phd/ghostty) · [kitty](terminal/tinted/phd/kitty.conf) · [Alacritty](terminal/tinted/phd/alacritty.toml) · [WezTerm](terminal/tinted/phd/wezterm.toml) |
| Piatto Light | `piatto-light` | Light | [desktop](previews/tinted/piatto-light-desktop.svg) · [terminal](previews/tinted/piatto-light-terminal.svg) | [Windows Terminal](terminal/tinted/piatto-light/windows-terminal.json) · [iTerm2](terminal/tinted/piatto-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/piatto-light/ghostty) · [kitty](terminal/tinted/piatto-light/kitty.conf) · [Alacritty](terminal/tinted/piatto-light/alacritty.toml) · [WezTerm](terminal/tinted/piatto-light/wezterm.toml) |
| pinky | `pinky` | Dark | [desktop](previews/tinted/pinky-desktop.svg) · [terminal](previews/tinted/pinky-terminal.svg) | [Windows Terminal](terminal/tinted/pinky/windows-terminal.json) · [iTerm2](terminal/tinted/pinky/iterm2.itermcolors) · [Ghostty](terminal/tinted/pinky/ghostty) · [kitty](terminal/tinted/pinky/kitty.conf) · [Alacritty](terminal/tinted/pinky/alacritty.toml) · [WezTerm](terminal/tinted/pinky/wezterm.toml) |
| Pnevma | `pnevma` | Dark | [desktop](previews/tinted/pnevma-desktop.svg) · [terminal](previews/tinted/pnevma-terminal.svg) | [Windows Terminal](terminal/tinted/pnevma/windows-terminal.json) · [iTerm2](terminal/tinted/pnevma/iterm2.itermcolors) · [Ghostty](terminal/tinted/pnevma/ghostty) · [kitty](terminal/tinted/pnevma/kitty.conf) · [Alacritty](terminal/tinted/pnevma/alacritty.toml) · [WezTerm](terminal/tinted/pnevma/wezterm.toml) |
| Pop | `pop` | Dark | [desktop](previews/tinted/pop-desktop.svg) · [terminal](previews/tinted/pop-terminal.svg) | [Windows Terminal](terminal/tinted/pop/windows-terminal.json) · [iTerm2](terminal/tinted/pop/iterm2.itermcolors) · [Ghostty](terminal/tinted/pop/ghostty) · [kitty](terminal/tinted/pop/kitty.conf) · [Alacritty](terminal/tinted/pop/alacritty.toml) · [WezTerm](terminal/tinted/pop/wezterm.toml) |
| Porple | `porple` | Dark | [desktop](previews/tinted/porple-desktop.svg) · [terminal](previews/tinted/porple-terminal.svg) | [Windows Terminal](terminal/tinted/porple/windows-terminal.json) · [iTerm2](terminal/tinted/porple/iterm2.itermcolors) · [Ghostty](terminal/tinted/porple/ghostty) · [kitty](terminal/tinted/porple/kitty.conf) · [Alacritty](terminal/tinted/porple/alacritty.toml) · [WezTerm](terminal/tinted/porple/wezterm.toml) |
| Praha | `praha` | Dark | [desktop](previews/tinted/praha-desktop.svg) · [terminal](previews/tinted/praha-terminal.svg) | [Windows Terminal](terminal/tinted/praha/windows-terminal.json) · [iTerm2](terminal/tinted/praha/iterm2.itermcolors) · [Ghostty](terminal/tinted/praha/ghostty) · [kitty](terminal/tinted/praha/kitty.conf) · [Alacritty](terminal/tinted/praha/alacritty.toml) · [WezTerm](terminal/tinted/praha/wezterm.toml) |
| Precious Dark Eleven | `precious-dark-eleven` | Dark | [desktop](previews/tinted/precious-dark-eleven-desktop.svg) · [terminal](previews/tinted/precious-dark-eleven-terminal.svg) | [Windows Terminal](terminal/tinted/precious-dark-eleven/windows-terminal.json) · [iTerm2](terminal/tinted/precious-dark-eleven/iterm2.itermcolors) · [Ghostty](terminal/tinted/precious-dark-eleven/ghostty) · [kitty](terminal/tinted/precious-dark-eleven/kitty.conf) · [Alacritty](terminal/tinted/precious-dark-eleven/alacritty.toml) · [WezTerm](terminal/tinted/precious-dark-eleven/wezterm.toml) |
| Precious Light Warm | `precious-light-warm` | Light | [desktop](previews/tinted/precious-light-warm-desktop.svg) · [terminal](previews/tinted/precious-light-warm-terminal.svg) | [Windows Terminal](terminal/tinted/precious-light-warm/windows-terminal.json) · [iTerm2](terminal/tinted/precious-light-warm/iterm2.itermcolors) · [Ghostty](terminal/tinted/precious-light-warm/ghostty) · [kitty](terminal/tinted/precious-light-warm/kitty.conf) · [Alacritty](terminal/tinted/precious-light-warm/alacritty.toml) · [WezTerm](terminal/tinted/precious-light-warm/wezterm.toml) |
| Primer Dark | `primer-dark` | Dark | [desktop](previews/tinted/primer-dark-desktop.svg) · [terminal](previews/tinted/primer-dark-terminal.svg) | [Windows Terminal](terminal/tinted/primer-dark/windows-terminal.json) · [iTerm2](terminal/tinted/primer-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/primer-dark/ghostty) · [kitty](terminal/tinted/primer-dark/kitty.conf) · [Alacritty](terminal/tinted/primer-dark/alacritty.toml) · [WezTerm](terminal/tinted/primer-dark/wezterm.toml) |
| Primer Light | `primer-light` | Light | [desktop](previews/tinted/primer-light-desktop.svg) · [terminal](previews/tinted/primer-light-terminal.svg) | [Windows Terminal](terminal/tinted/primer-light/windows-terminal.json) · [iTerm2](terminal/tinted/primer-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/primer-light/ghostty) · [kitty](terminal/tinted/primer-light/kitty.conf) · [Alacritty](terminal/tinted/primer-light/alacritty.toml) · [WezTerm](terminal/tinted/primer-light/wezterm.toml) |
| Pro Light | `pro-light` | Light | [desktop](previews/tinted/pro-light-desktop.svg) · [terminal](previews/tinted/pro-light-terminal.svg) | [Windows Terminal](terminal/tinted/pro-light/windows-terminal.json) · [iTerm2](terminal/tinted/pro-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/pro-light/ghostty) · [kitty](terminal/tinted/pro-light/kitty.conf) · [Alacritty](terminal/tinted/pro-light/alacritty.toml) · [WezTerm](terminal/tinted/pro-light/wezterm.toml) |
| Purple Rain | `purple-rain` | Dark | [desktop](previews/tinted/purple-rain-desktop.svg) · [terminal](previews/tinted/purple-rain-terminal.svg) | [Windows Terminal](terminal/tinted/purple-rain/windows-terminal.json) · [iTerm2](terminal/tinted/purple-rain/iterm2.itermcolors) · [Ghostty](terminal/tinted/purple-rain/ghostty) · [kitty](terminal/tinted/purple-rain/kitty.conf) · [Alacritty](terminal/tinted/purple-rain/alacritty.toml) · [WezTerm](terminal/tinted/purple-rain/wezterm.toml) |
| Purpledream | `purpledream` | Dark | [desktop](previews/tinted/purpledream-desktop.svg) · [terminal](previews/tinted/purpledream-terminal.svg) | [Windows Terminal](terminal/tinted/purpledream/windows-terminal.json) · [iTerm2](terminal/tinted/purpledream/iterm2.itermcolors) · [Ghostty](terminal/tinted/purpledream/ghostty) · [kitty](terminal/tinted/purpledream/kitty.conf) · [Alacritty](terminal/tinted/purpledream/alacritty.toml) · [WezTerm](terminal/tinted/purpledream/wezterm.toml) |
| Qualia | `qualia` | Dark | [desktop](previews/tinted/qualia-desktop.svg) · [terminal](previews/tinted/qualia-terminal.svg) | [Windows Terminal](terminal/tinted/qualia/windows-terminal.json) · [iTerm2](terminal/tinted/qualia/iterm2.itermcolors) · [Ghostty](terminal/tinted/qualia/ghostty) · [kitty](terminal/tinted/qualia/kitty.conf) · [Alacritty](terminal/tinted/qualia/alacritty.toml) · [WezTerm](terminal/tinted/qualia/wezterm.toml) |
| Railscasts | `railscasts` | Dark | [desktop](previews/tinted/railscasts-desktop.svg) · [terminal](previews/tinted/railscasts-terminal.svg) | [Windows Terminal](terminal/tinted/railscasts/windows-terminal.json) · [iTerm2](terminal/tinted/railscasts/iterm2.itermcolors) · [Ghostty](terminal/tinted/railscasts/ghostty) · [kitty](terminal/tinted/railscasts/kitty.conf) · [Alacritty](terminal/tinted/railscasts/alacritty.toml) · [WezTerm](terminal/tinted/railscasts/wezterm.toml) |
| Rebecca | `rebecca` | Dark | [desktop](previews/tinted/rebecca-desktop.svg) · [terminal](previews/tinted/rebecca-terminal.svg) | [Windows Terminal](terminal/tinted/rebecca/windows-terminal.json) · [iTerm2](terminal/tinted/rebecca/iterm2.itermcolors) · [Ghostty](terminal/tinted/rebecca/ghostty) · [kitty](terminal/tinted/rebecca/kitty.conf) · [Alacritty](terminal/tinted/rebecca/alacritty.toml) · [WezTerm](terminal/tinted/rebecca/wezterm.toml) |
| Sagelight | `sagelight` | Light | [desktop](previews/tinted/sagelight-desktop.svg) · [terminal](previews/tinted/sagelight-terminal.svg) | [Windows Terminal](terminal/tinted/sagelight/windows-terminal.json) · [iTerm2](terminal/tinted/sagelight/iterm2.itermcolors) · [Ghostty](terminal/tinted/sagelight/ghostty) · [kitty](terminal/tinted/sagelight/kitty.conf) · [Alacritty](terminal/tinted/sagelight/alacritty.toml) · [WezTerm](terminal/tinted/sagelight/wezterm.toml) |
| Sakura | `sakura` | Light | [desktop](previews/tinted/sakura-desktop.svg) · [terminal](previews/tinted/sakura-terminal.svg) | [Windows Terminal](terminal/tinted/sakura/windows-terminal.json) · [iTerm2](terminal/tinted/sakura/iterm2.itermcolors) · [Ghostty](terminal/tinted/sakura/ghostty) · [kitty](terminal/tinted/sakura/kitty.conf) · [Alacritty](terminal/tinted/sakura/alacritty.toml) · [WezTerm](terminal/tinted/sakura/wezterm.toml) |
| Scarlet Protocol | `scarlet-protocol` | Dark | [desktop](previews/tinted/scarlet-protocol-desktop.svg) · [terminal](previews/tinted/scarlet-protocol-terminal.svg) | [Windows Terminal](terminal/tinted/scarlet-protocol/windows-terminal.json) · [iTerm2](terminal/tinted/scarlet-protocol/iterm2.itermcolors) · [Ghostty](terminal/tinted/scarlet-protocol/ghostty) · [kitty](terminal/tinted/scarlet-protocol/kitty.conf) · [Alacritty](terminal/tinted/scarlet-protocol/alacritty.toml) · [WezTerm](terminal/tinted/scarlet-protocol/wezterm.toml) |
| selenized-black | `selenized-black` | Dark | [desktop](previews/tinted/selenized-black-desktop.svg) · [terminal](previews/tinted/selenized-black-terminal.svg) | [Windows Terminal](terminal/tinted/selenized-black/windows-terminal.json) · [iTerm2](terminal/tinted/selenized-black/iterm2.itermcolors) · [Ghostty](terminal/tinted/selenized-black/ghostty) · [kitty](terminal/tinted/selenized-black/kitty.conf) · [Alacritty](terminal/tinted/selenized-black/alacritty.toml) · [WezTerm](terminal/tinted/selenized-black/wezterm.toml) |
| selenized-dark | `selenized-dark` | Dark | [desktop](previews/tinted/selenized-dark-desktop.svg) · [terminal](previews/tinted/selenized-dark-terminal.svg) | [Windows Terminal](terminal/tinted/selenized-dark/windows-terminal.json) · [iTerm2](terminal/tinted/selenized-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/selenized-dark/ghostty) · [kitty](terminal/tinted/selenized-dark/kitty.conf) · [Alacritty](terminal/tinted/selenized-dark/alacritty.toml) · [WezTerm](terminal/tinted/selenized-dark/wezterm.toml) |
| selenized-white | `selenized-white` | Light | [desktop](previews/tinted/selenized-white-desktop.svg) · [terminal](previews/tinted/selenized-white-terminal.svg) | [Windows Terminal](terminal/tinted/selenized-white/windows-terminal.json) · [iTerm2](terminal/tinted/selenized-white/iterm2.itermcolors) · [Ghostty](terminal/tinted/selenized-white/ghostty) · [kitty](terminal/tinted/selenized-white/kitty.conf) · [Alacritty](terminal/tinted/selenized-white/alacritty.toml) · [WezTerm](terminal/tinted/selenized-white/wezterm.toml) |
| Sequoia Monochrome Light | `sequoia-monochrome-light` | Light | [desktop](previews/tinted/sequoia-monochrome-light-desktop.svg) · [terminal](previews/tinted/sequoia-monochrome-light-terminal.svg) | [Windows Terminal](terminal/tinted/sequoia-monochrome-light/windows-terminal.json) · [iTerm2](terminal/tinted/sequoia-monochrome-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/sequoia-monochrome-light/ghostty) · [kitty](terminal/tinted/sequoia-monochrome-light/kitty.conf) · [Alacritty](terminal/tinted/sequoia-monochrome-light/alacritty.toml) · [WezTerm](terminal/tinted/sequoia-monochrome-light/wezterm.toml) |
| Sequoia Moonlight Light | `sequoia-moonlight-light` | Light | [desktop](previews/tinted/sequoia-moonlight-light-desktop.svg) · [terminal](previews/tinted/sequoia-moonlight-light-terminal.svg) | [Windows Terminal](terminal/tinted/sequoia-moonlight-light/windows-terminal.json) · [iTerm2](terminal/tinted/sequoia-moonlight-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/sequoia-moonlight-light/ghostty) · [kitty](terminal/tinted/sequoia-moonlight-light/kitty.conf) · [Alacritty](terminal/tinted/sequoia-moonlight-light/alacritty.toml) · [WezTerm](terminal/tinted/sequoia-moonlight-light/wezterm.toml) |
| Sequoia Retro Light | `sequoia-retro-light` | Light | [desktop](previews/tinted/sequoia-retro-light-desktop.svg) · [terminal](previews/tinted/sequoia-retro-light-terminal.svg) | [Windows Terminal](terminal/tinted/sequoia-retro-light/windows-terminal.json) · [iTerm2](terminal/tinted/sequoia-retro-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/sequoia-retro-light/ghostty) · [kitty](terminal/tinted/sequoia-retro-light/kitty.conf) · [Alacritty](terminal/tinted/sequoia-retro-light/alacritty.toml) · [WezTerm](terminal/tinted/sequoia-retro-light/wezterm.toml) |
| Serendipity Midnight | `serendipity-midnight` | Dark | [desktop](previews/tinted/serendipity-midnight-desktop.svg) · [terminal](previews/tinted/serendipity-midnight-terminal.svg) | [Windows Terminal](terminal/tinted/serendipity-midnight/windows-terminal.json) · [iTerm2](terminal/tinted/serendipity-midnight/iterm2.itermcolors) · [Ghostty](terminal/tinted/serendipity-midnight/ghostty) · [kitty](terminal/tinted/serendipity-midnight/kitty.conf) · [Alacritty](terminal/tinted/serendipity-midnight/alacritty.toml) · [WezTerm](terminal/tinted/serendipity-midnight/wezterm.toml) |
| Serendipity Morning | `serendipity-morning` | Light | [desktop](previews/tinted/serendipity-morning-desktop.svg) · [terminal](previews/tinted/serendipity-morning-terminal.svg) | [Windows Terminal](terminal/tinted/serendipity-morning/windows-terminal.json) · [iTerm2](terminal/tinted/serendipity-morning/iterm2.itermcolors) · [Ghostty](terminal/tinted/serendipity-morning/ghostty) · [kitty](terminal/tinted/serendipity-morning/kitty.conf) · [Alacritty](terminal/tinted/serendipity-morning/alacritty.toml) · [WezTerm](terminal/tinted/serendipity-morning/wezterm.toml) |
| Serendipity Sunset | `serendipity-sunset` | Dark | [desktop](previews/tinted/serendipity-sunset-desktop.svg) · [terminal](previews/tinted/serendipity-sunset-terminal.svg) | [Windows Terminal](terminal/tinted/serendipity-sunset/windows-terminal.json) · [iTerm2](terminal/tinted/serendipity-sunset/iterm2.itermcolors) · [Ghostty](terminal/tinted/serendipity-sunset/ghostty) · [kitty](terminal/tinted/serendipity-sunset/kitty.conf) · [Alacritty](terminal/tinted/serendipity-sunset/alacritty.toml) · [WezTerm](terminal/tinted/serendipity-sunset/wezterm.toml) |
| Seti UI | `seti` | Dark | [desktop](previews/tinted/seti-desktop.svg) · [terminal](previews/tinted/seti-terminal.svg) | [Windows Terminal](terminal/tinted/seti/windows-terminal.json) · [iTerm2](terminal/tinted/seti/iterm2.itermcolors) · [Ghostty](terminal/tinted/seti/ghostty) · [kitty](terminal/tinted/seti/kitty.conf) · [Alacritty](terminal/tinted/seti/alacritty.toml) · [WezTerm](terminal/tinted/seti/wezterm.toml) |
| ShadeSmear Dark | `shadesmear-dark` | Dark | [desktop](previews/tinted/shadesmear-dark-desktop.svg) · [terminal](previews/tinted/shadesmear-dark-terminal.svg) | [Windows Terminal](terminal/tinted/shadesmear-dark/windows-terminal.json) · [iTerm2](terminal/tinted/shadesmear-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/shadesmear-dark/ghostty) · [kitty](terminal/tinted/shadesmear-dark/kitty.conf) · [Alacritty](terminal/tinted/shadesmear-dark/alacritty.toml) · [WezTerm](terminal/tinted/shadesmear-dark/wezterm.toml) |
| ShadeSmear Light | `shadesmear-light` | Light | [desktop](previews/tinted/shadesmear-light-desktop.svg) · [terminal](previews/tinted/shadesmear-light-terminal.svg) | [Windows Terminal](terminal/tinted/shadesmear-light/windows-terminal.json) · [iTerm2](terminal/tinted/shadesmear-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/shadesmear-light/ghostty) · [kitty](terminal/tinted/shadesmear-light/kitty.conf) · [Alacritty](terminal/tinted/shadesmear-light/alacritty.toml) · [WezTerm](terminal/tinted/shadesmear-light/wezterm.toml) |
| Shapeshifter | `shapeshifter` | Light | [desktop](previews/tinted/shapeshifter-desktop.svg) · [terminal](previews/tinted/shapeshifter-terminal.svg) | [Windows Terminal](terminal/tinted/shapeshifter/windows-terminal.json) · [iTerm2](terminal/tinted/shapeshifter/iterm2.itermcolors) · [Ghostty](terminal/tinted/shapeshifter/ghostty) · [kitty](terminal/tinted/shapeshifter/kitty.conf) · [Alacritty](terminal/tinted/shapeshifter/alacritty.toml) · [WezTerm](terminal/tinted/shapeshifter/wezterm.toml) |
| Silk Dark | `silk-dark` | Dark | [desktop](previews/tinted/silk-dark-desktop.svg) · [terminal](previews/tinted/silk-dark-terminal.svg) | [Windows Terminal](terminal/tinted/silk-dark/windows-terminal.json) · [iTerm2](terminal/tinted/silk-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/silk-dark/ghostty) · [kitty](terminal/tinted/silk-dark/kitty.conf) · [Alacritty](terminal/tinted/silk-dark/alacritty.toml) · [WezTerm](terminal/tinted/silk-dark/wezterm.toml) |
| Silk Light | `silk-light` | Light | [desktop](previews/tinted/silk-light-desktop.svg) · [terminal](previews/tinted/silk-light-terminal.svg) | [Windows Terminal](terminal/tinted/silk-light/windows-terminal.json) · [iTerm2](terminal/tinted/silk-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/silk-light/ghostty) · [kitty](terminal/tinted/silk-light/kitty.conf) · [Alacritty](terminal/tinted/silk-light/alacritty.toml) · [WezTerm](terminal/tinted/silk-light/wezterm.toml) |
| Slate | `slate` | Dark | [desktop](previews/tinted/slate-desktop.svg) · [terminal](previews/tinted/slate-terminal.svg) | [Windows Terminal](terminal/tinted/slate/windows-terminal.json) · [iTerm2](terminal/tinted/slate/iterm2.itermcolors) · [Ghostty](terminal/tinted/slate/ghostty) · [kitty](terminal/tinted/slate/kitty.conf) · [Alacritty](terminal/tinted/slate/alacritty.toml) · [WezTerm](terminal/tinted/slate/wezterm.toml) |
| Snazzy | `snazzy` | Dark | [desktop](previews/tinted/snazzy-desktop.svg) · [terminal](previews/tinted/snazzy-terminal.svg) | [Windows Terminal](terminal/tinted/snazzy/windows-terminal.json) · [iTerm2](terminal/tinted/snazzy/iterm2.itermcolors) · [Ghostty](terminal/tinted/snazzy/ghostty) · [kitty](terminal/tinted/snazzy/kitty.conf) · [Alacritty](terminal/tinted/snazzy/alacritty.toml) · [WezTerm](terminal/tinted/snazzy/wezterm.toml) |
| Solar Flare | `solarflare` | Dark | [desktop](previews/tinted/solarflare-desktop.svg) · [terminal](previews/tinted/solarflare-terminal.svg) | [Windows Terminal](terminal/tinted/solarflare/windows-terminal.json) · [iTerm2](terminal/tinted/solarflare/iterm2.itermcolors) · [Ghostty](terminal/tinted/solarflare/ghostty) · [kitty](terminal/tinted/solarflare/kitty.conf) · [Alacritty](terminal/tinted/solarflare/alacritty.toml) · [WezTerm](terminal/tinted/solarflare/wezterm.toml) |
| Solar Flare Light | `solarflare-light` | Light | [desktop](previews/tinted/solarflare-light-desktop.svg) · [terminal](previews/tinted/solarflare-light-terminal.svg) | [Windows Terminal](terminal/tinted/solarflare-light/windows-terminal.json) · [iTerm2](terminal/tinted/solarflare-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/solarflare-light/ghostty) · [kitty](terminal/tinted/solarflare-light/kitty.conf) · [Alacritty](terminal/tinted/solarflare-light/alacritty.toml) · [WezTerm](terminal/tinted/solarflare-light/wezterm.toml) |
| Solarized Dark Higher Contrast | `solarized-dark-higher-contrast` | Dark | [desktop](previews/tinted/solarized-dark-higher-contrast-desktop.svg) · [terminal](previews/tinted/solarized-dark-higher-contrast-terminal.svg) | [Windows Terminal](terminal/tinted/solarized-dark-higher-contrast/windows-terminal.json) · [iTerm2](terminal/tinted/solarized-dark-higher-contrast/iterm2.itermcolors) · [Ghostty](terminal/tinted/solarized-dark-higher-contrast/ghostty) · [kitty](terminal/tinted/solarized-dark-higher-contrast/kitty.conf) · [Alacritty](terminal/tinted/solarized-dark-higher-contrast/alacritty.toml) · [WezTerm](terminal/tinted/solarized-dark-higher-contrast/wezterm.toml) |
| Solarized Dark Patched | `solarized-dark-patched` | Dark | [desktop](previews/tinted/solarized-dark-patched-desktop.svg) · [terminal](previews/tinted/solarized-dark-patched-terminal.svg) | [Windows Terminal](terminal/tinted/solarized-dark-patched/windows-terminal.json) · [iTerm2](terminal/tinted/solarized-dark-patched/iterm2.itermcolors) · [Ghostty](terminal/tinted/solarized-dark-patched/ghostty) · [kitty](terminal/tinted/solarized-dark-patched/kitty.conf) · [Alacritty](terminal/tinted/solarized-dark-patched/alacritty.toml) · [WezTerm](terminal/tinted/solarized-dark-patched/wezterm.toml) |
| Space Gray Eighties | `space-gray-eighties` | Dark | [desktop](previews/tinted/space-gray-eighties-desktop.svg) · [terminal](previews/tinted/space-gray-eighties-terminal.svg) | [Windows Terminal](terminal/tinted/space-gray-eighties/windows-terminal.json) · [iTerm2](terminal/tinted/space-gray-eighties/iterm2.itermcolors) · [Ghostty](terminal/tinted/space-gray-eighties/ghostty) · [kitty](terminal/tinted/space-gray-eighties/kitty.conf) · [Alacritty](terminal/tinted/space-gray-eighties/alacritty.toml) · [WezTerm](terminal/tinted/space-gray-eighties/wezterm.toml) |
| Spaceduck | `spaceduck` | Dark | [desktop](previews/tinted/spaceduck-desktop.svg) · [terminal](previews/tinted/spaceduck-terminal.svg) | [Windows Terminal](terminal/tinted/spaceduck/windows-terminal.json) · [iTerm2](terminal/tinted/spaceduck/iterm2.itermcolors) · [Ghostty](terminal/tinted/spaceduck/ghostty) · [kitty](terminal/tinted/spaceduck/kitty.conf) · [Alacritty](terminal/tinted/spaceduck/alacritty.toml) · [WezTerm](terminal/tinted/spaceduck/wezterm.toml) |
| Spacemacs | `spacemacs` | Dark | [desktop](previews/tinted/spacemacs-desktop.svg) · [terminal](previews/tinted/spacemacs-terminal.svg) | [Windows Terminal](terminal/tinted/spacemacs/windows-terminal.json) · [iTerm2](terminal/tinted/spacemacs/iterm2.itermcolors) · [Ghostty](terminal/tinted/spacemacs/ghostty) · [kitty](terminal/tinted/spacemacs/kitty.conf) · [Alacritty](terminal/tinted/spacemacs/alacritty.toml) · [WezTerm](terminal/tinted/spacemacs/wezterm.toml) |
| Sparky | `sparky` | Dark | [desktop](previews/tinted/sparky-desktop.svg) · [terminal](previews/tinted/sparky-terminal.svg) | [Windows Terminal](terminal/tinted/sparky/windows-terminal.json) · [iTerm2](terminal/tinted/sparky/iterm2.itermcolors) · [Ghostty](terminal/tinted/sparky/ghostty) · [kitty](terminal/tinted/sparky/kitty.conf) · [Alacritty](terminal/tinted/sparky/alacritty.toml) · [WezTerm](terminal/tinted/sparky/wezterm.toml) |
| Spiderman | `spiderman` | Dark | [desktop](previews/tinted/spiderman-desktop.svg) · [terminal](previews/tinted/spiderman-terminal.svg) | [Windows Terminal](terminal/tinted/spiderman/windows-terminal.json) · [iTerm2](terminal/tinted/spiderman/iterm2.itermcolors) · [Ghostty](terminal/tinted/spiderman/ghostty) · [kitty](terminal/tinted/spiderman/kitty.conf) · [Alacritty](terminal/tinted/spiderman/alacritty.toml) · [WezTerm](terminal/tinted/spiderman/wezterm.toml) |
| Square | `square` | Dark | [desktop](previews/tinted/square-desktop.svg) · [terminal](previews/tinted/square-terminal.svg) | [Windows Terminal](terminal/tinted/square/windows-terminal.json) · [iTerm2](terminal/tinted/square/iterm2.itermcolors) · [Ghostty](terminal/tinted/square/ghostty) · [kitty](terminal/tinted/square/kitty.conf) · [Alacritty](terminal/tinted/square/alacritty.toml) · [WezTerm](terminal/tinted/square/wezterm.toml) |
| standardized-dark | `standardized-dark` | Dark | [desktop](previews/tinted/standardized-dark-desktop.svg) · [terminal](previews/tinted/standardized-dark-terminal.svg) | [Windows Terminal](terminal/tinted/standardized-dark/windows-terminal.json) · [iTerm2](terminal/tinted/standardized-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/standardized-dark/ghostty) · [kitty](terminal/tinted/standardized-dark/kitty.conf) · [Alacritty](terminal/tinted/standardized-dark/alacritty.toml) · [WezTerm](terminal/tinted/standardized-dark/wezterm.toml) |
| standardized-light | `standardized-light` | Light | [desktop](previews/tinted/standardized-light-desktop.svg) · [terminal](previews/tinted/standardized-light-terminal.svg) | [Windows Terminal](terminal/tinted/standardized-light/windows-terminal.json) · [iTerm2](terminal/tinted/standardized-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/standardized-light/ghostty) · [kitty](terminal/tinted/standardized-light/kitty.conf) · [Alacritty](terminal/tinted/standardized-light/alacritty.toml) · [WezTerm](terminal/tinted/standardized-light/wezterm.toml) |
| Still Alive | `still-alive` | Light | [desktop](previews/tinted/still-alive-desktop.svg) · [terminal](previews/tinted/still-alive-terminal.svg) | [Windows Terminal](terminal/tinted/still-alive/windows-terminal.json) · [iTerm2](terminal/tinted/still-alive/iterm2.itermcolors) · [Ghostty](terminal/tinted/still-alive/ghostty) · [kitty](terminal/tinted/still-alive/kitty.conf) · [Alacritty](terminal/tinted/still-alive/alacritty.toml) · [WezTerm](terminal/tinted/still-alive/wezterm.toml) |
| Stranger Theme Dimension X | `stranger-theme-dimension-x` | Dark | [desktop](previews/tinted/stranger-theme-dimension-x-desktop.svg) · [terminal](previews/tinted/stranger-theme-dimension-x-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-dimension-x/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-dimension-x/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-dimension-x/ghostty) · [kitty](terminal/tinted/stranger-theme-dimension-x/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-dimension-x/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-dimension-x/wezterm.toml) |
| Stranger Theme Hawkins | `stranger-theme-hawkins` | Dark | [desktop](previews/tinted/stranger-theme-hawkins-desktop.svg) · [terminal](previews/tinted/stranger-theme-hawkins-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-hawkins/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-hawkins/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-hawkins/ghostty) · [kitty](terminal/tinted/stranger-theme-hawkins/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-hawkins/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-hawkins/wezterm.toml) |
| Stranger Theme Starcourt | `stranger-theme-starcourt` | Dark | [desktop](previews/tinted/stranger-theme-starcourt-desktop.svg) · [terminal](previews/tinted/stranger-theme-starcourt-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-starcourt/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-starcourt/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-starcourt/ghostty) · [kitty](terminal/tinted/stranger-theme-starcourt/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-starcourt/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-starcourt/wezterm.toml) |
| Stranger Theme The Lab | `stranger-theme-the-lab` | Dark | [desktop](previews/tinted/stranger-theme-the-lab-desktop.svg) · [terminal](previews/tinted/stranger-theme-the-lab-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-the-lab/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-the-lab/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-the-lab/ghostty) · [kitty](terminal/tinted/stranger-theme-the-lab/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-the-lab/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-the-lab/wezterm.toml) |
| Stranger Theme Tigers | `stranger-theme-tigers` | Dark | [desktop](previews/tinted/stranger-theme-tigers-desktop.svg) · [terminal](previews/tinted/stranger-theme-tigers-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-tigers/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-tigers/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-tigers/ghostty) · [kitty](terminal/tinted/stranger-theme-tigers/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-tigers/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-tigers/wezterm.toml) |
| Stranger Theme Upside Down | `stranger-theme-upside-down` | Dark | [desktop](previews/tinted/stranger-theme-upside-down-desktop.svg) · [terminal](previews/tinted/stranger-theme-upside-down-terminal.svg) | [Windows Terminal](terminal/tinted/stranger-theme-upside-down/windows-terminal.json) · [iTerm2](terminal/tinted/stranger-theme-upside-down/iterm2.itermcolors) · [Ghostty](terminal/tinted/stranger-theme-upside-down/ghostty) · [kitty](terminal/tinted/stranger-theme-upside-down/kitty.conf) · [Alacritty](terminal/tinted/stranger-theme-upside-down/alacritty.toml) · [WezTerm](terminal/tinted/stranger-theme-upside-down/wezterm.toml) |
| Summerfruit Dark | `summerfruit-dark` | Dark | [desktop](previews/tinted/summerfruit-dark-desktop.svg) · [terminal](previews/tinted/summerfruit-dark-terminal.svg) | [Windows Terminal](terminal/tinted/summerfruit-dark/windows-terminal.json) · [iTerm2](terminal/tinted/summerfruit-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/summerfruit-dark/ghostty) · [kitty](terminal/tinted/summerfruit-dark/kitty.conf) · [Alacritty](terminal/tinted/summerfruit-dark/alacritty.toml) · [WezTerm](terminal/tinted/summerfruit-dark/wezterm.toml) |
| Summerfruit Light | `summerfruit-light` | Light | [desktop](previews/tinted/summerfruit-light-desktop.svg) · [terminal](previews/tinted/summerfruit-light-terminal.svg) | [Windows Terminal](terminal/tinted/summerfruit-light/windows-terminal.json) · [iTerm2](terminal/tinted/summerfruit-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/summerfruit-light/ghostty) · [kitty](terminal/tinted/summerfruit-light/kitty.conf) · [Alacritty](terminal/tinted/summerfruit-light/alacritty.toml) · [WezTerm](terminal/tinted/summerfruit-light/wezterm.toml) |
| Sundried | `sundried` | Dark | [desktop](previews/tinted/sundried-desktop.svg) · [terminal](previews/tinted/sundried-terminal.svg) | [Windows Terminal](terminal/tinted/sundried/windows-terminal.json) · [iTerm2](terminal/tinted/sundried/iterm2.itermcolors) · [Ghostty](terminal/tinted/sundried/ghostty) · [kitty](terminal/tinted/sundried/kitty.conf) · [Alacritty](terminal/tinted/sundried/alacritty.toml) · [WezTerm](terminal/tinted/sundried/wezterm.toml) |
| Swamp Dark | `swamp-dark` | Dark | [desktop](previews/tinted/swamp-dark-desktop.svg) · [terminal](previews/tinted/swamp-dark-terminal.svg) | [Windows Terminal](terminal/tinted/swamp-dark/windows-terminal.json) · [iTerm2](terminal/tinted/swamp-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/swamp-dark/ghostty) · [kitty](terminal/tinted/swamp-dark/kitty.conf) · [Alacritty](terminal/tinted/swamp-dark/alacritty.toml) · [WezTerm](terminal/tinted/swamp-dark/wezterm.toml) |
| Synth Midnight Terminal Dark | `synth-midnight-dark` | Dark | [desktop](previews/tinted/synth-midnight-dark-desktop.svg) · [terminal](previews/tinted/synth-midnight-dark-terminal.svg) | [Windows Terminal](terminal/tinted/synth-midnight-dark/windows-terminal.json) · [iTerm2](terminal/tinted/synth-midnight-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/synth-midnight-dark/ghostty) · [kitty](terminal/tinted/synth-midnight-dark/kitty.conf) · [Alacritty](terminal/tinted/synth-midnight-dark/alacritty.toml) · [WezTerm](terminal/tinted/synth-midnight-dark/wezterm.toml) |
| Synth Midnight Terminal Light | `synth-midnight-light` | Light | [desktop](previews/tinted/synth-midnight-light-desktop.svg) · [terminal](previews/tinted/synth-midnight-light-terminal.svg) | [Windows Terminal](terminal/tinted/synth-midnight-light/windows-terminal.json) · [iTerm2](terminal/tinted/synth-midnight-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/synth-midnight-light/ghostty) · [kitty](terminal/tinted/synth-midnight-light/kitty.conf) · [Alacritty](terminal/tinted/synth-midnight-light/alacritty.toml) · [WezTerm](terminal/tinted/synth-midnight-light/wezterm.toml) |
| Tango Adapted | `tango-adapted` | Light | [desktop](previews/tinted/tango-adapted-desktop.svg) · [terminal](previews/tinted/tango-adapted-terminal.svg) | [Windows Terminal](terminal/tinted/tango-adapted/windows-terminal.json) · [iTerm2](terminal/tinted/tango-adapted/iterm2.itermcolors) · [Ghostty](terminal/tinted/tango-adapted/ghostty) · [kitty](terminal/tinted/tango-adapted/kitty.conf) · [Alacritty](terminal/tinted/tango-adapted/alacritty.toml) · [WezTerm](terminal/tinted/tango-adapted/wezterm.toml) |
| tender | `tender` | Dark | [desktop](previews/tinted/tender-desktop.svg) · [terminal](previews/tinted/tender-terminal.svg) | [Windows Terminal](terminal/tinted/tender/windows-terminal.json) · [iTerm2](terminal/tinted/tender/iterm2.itermcolors) · [Ghostty](terminal/tinted/tender/ghostty) · [kitty](terminal/tinted/tender/kitty.conf) · [Alacritty](terminal/tinted/tender/alacritty.toml) · [WezTerm](terminal/tinted/tender/wezterm.toml) |
| terafox | `terafox` | Dark | [desktop](previews/tinted/terafox-desktop.svg) · [terminal](previews/tinted/terafox-terminal.svg) | [Windows Terminal](terminal/tinted/terafox/windows-terminal.json) · [iTerm2](terminal/tinted/terafox/iterm2.itermcolors) · [Ghostty](terminal/tinted/terafox/ghostty) · [kitty](terminal/tinted/terafox/kitty.conf) · [Alacritty](terminal/tinted/terafox/alacritty.toml) · [WezTerm](terminal/tinted/terafox/wezterm.toml) |
| Terracotta | `terracotta` | Light | [desktop](previews/tinted/terracotta-desktop.svg) · [terminal](previews/tinted/terracotta-terminal.svg) | [Windows Terminal](terminal/tinted/terracotta/windows-terminal.json) · [iTerm2](terminal/tinted/terracotta/iterm2.itermcolors) · [Ghostty](terminal/tinted/terracotta/ghostty) · [kitty](terminal/tinted/terracotta/kitty.conf) · [Alacritty](terminal/tinted/terracotta/alacritty.toml) · [WezTerm](terminal/tinted/terracotta/wezterm.toml) |
| Terracotta Dark | `terracotta-dark` | Dark | [desktop](previews/tinted/terracotta-dark-desktop.svg) · [terminal](previews/tinted/terracotta-dark-terminal.svg) | [Windows Terminal](terminal/tinted/terracotta-dark/windows-terminal.json) · [iTerm2](terminal/tinted/terracotta-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/terracotta-dark/ghostty) · [kitty](terminal/tinted/terracotta-dark/kitty.conf) · [Alacritty](terminal/tinted/terracotta-dark/alacritty.toml) · [WezTerm](terminal/tinted/terracotta-dark/wezterm.toml) |
| Thayer Bright | `thayer-bright` | Dark | [desktop](previews/tinted/thayer-bright-desktop.svg) · [terminal](previews/tinted/thayer-bright-terminal.svg) | [Windows Terminal](terminal/tinted/thayer-bright/windows-terminal.json) · [iTerm2](terminal/tinted/thayer-bright/iterm2.itermcolors) · [Ghostty](terminal/tinted/thayer-bright/ghostty) · [kitty](terminal/tinted/thayer-bright/kitty.conf) · [Alacritty](terminal/tinted/thayer-bright/alacritty.toml) · [WezTerm](terminal/tinted/thayer-bright/wezterm.toml) |
| The Hulk | `the-hulk` | Dark | [desktop](previews/tinted/the-hulk-desktop.svg) · [terminal](previews/tinted/the-hulk-terminal.svg) | [Windows Terminal](terminal/tinted/the-hulk/windows-terminal.json) · [iTerm2](terminal/tinted/the-hulk/iterm2.itermcolors) · [Ghostty](terminal/tinted/the-hulk/ghostty) · [kitty](terminal/tinted/the-hulk/kitty.conf) · [Alacritty](terminal/tinted/the-hulk/alacritty.toml) · [WezTerm](terminal/tinted/the-hulk/wezterm.toml) |
| Tinta | `tinta` | Dark | [desktop](previews/tinted/tinta-desktop.svg) · [terminal](previews/tinted/tinta-terminal.svg) | [Windows Terminal](terminal/tinted/tinta/windows-terminal.json) · [iTerm2](terminal/tinted/tinta/iterm2.itermcolors) · [Ghostty](terminal/tinted/tinta/ghostty) · [kitty](terminal/tinted/tinta/kitty.conf) · [Alacritty](terminal/tinted/tinta/alacritty.toml) · [WezTerm](terminal/tinted/tinta/wezterm.toml) |
| Tokyo City Dark | `tokyo-city-dark` | Dark | [desktop](previews/tinted/tokyo-city-dark-desktop.svg) · [terminal](previews/tinted/tokyo-city-dark-terminal.svg) | [Windows Terminal](terminal/tinted/tokyo-city-dark/windows-terminal.json) · [iTerm2](terminal/tinted/tokyo-city-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/tokyo-city-dark/ghostty) · [kitty](terminal/tinted/tokyo-city-dark/kitty.conf) · [Alacritty](terminal/tinted/tokyo-city-dark/alacritty.toml) · [WezTerm](terminal/tinted/tokyo-city-dark/wezterm.toml) |
| Tokyo City Light | `tokyo-city-light` | Light | [desktop](previews/tinted/tokyo-city-light-desktop.svg) · [terminal](previews/tinted/tokyo-city-light-terminal.svg) | [Windows Terminal](terminal/tinted/tokyo-city-light/windows-terminal.json) · [iTerm2](terminal/tinted/tokyo-city-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/tokyo-city-light/ghostty) · [kitty](terminal/tinted/tokyo-city-light/kitty.conf) · [Alacritty](terminal/tinted/tokyo-city-light/alacritty.toml) · [WezTerm](terminal/tinted/tokyo-city-light/wezterm.toml) |
| Tokyo City Terminal Dark | `tokyo-city-terminal-dark` | Dark | [desktop](previews/tinted/tokyo-city-terminal-dark-desktop.svg) · [terminal](previews/tinted/tokyo-city-terminal-dark-terminal.svg) | [Windows Terminal](terminal/tinted/tokyo-city-terminal-dark/windows-terminal.json) · [iTerm2](terminal/tinted/tokyo-city-terminal-dark/iterm2.itermcolors) · [Ghostty](terminal/tinted/tokyo-city-terminal-dark/ghostty) · [kitty](terminal/tinted/tokyo-city-terminal-dark/kitty.conf) · [Alacritty](terminal/tinted/tokyo-city-terminal-dark/alacritty.toml) · [WezTerm](terminal/tinted/tokyo-city-terminal-dark/wezterm.toml) |
| Tokyo City Terminal Light | `tokyo-city-terminal-light` | Light | [desktop](previews/tinted/tokyo-city-terminal-light-desktop.svg) · [terminal](previews/tinted/tokyo-city-terminal-light-terminal.svg) | [Windows Terminal](terminal/tinted/tokyo-city-terminal-light/windows-terminal.json) · [iTerm2](terminal/tinted/tokyo-city-terminal-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/tokyo-city-terminal-light/ghostty) · [kitty](terminal/tinted/tokyo-city-terminal-light/kitty.conf) · [Alacritty](terminal/tinted/tokyo-city-terminal-light/alacritty.toml) · [WezTerm](terminal/tinted/tokyo-city-terminal-light/wezterm.toml) |
| Tokyo Night Moon | `tokyo-night-moon` | Dark | [desktop](previews/tinted/tokyo-night-moon-desktop.svg) · [terminal](previews/tinted/tokyo-night-moon-terminal.svg) | [Windows Terminal](terminal/tinted/tokyo-night-moon/windows-terminal.json) · [iTerm2](terminal/tinted/tokyo-night-moon/iterm2.itermcolors) · [Ghostty](terminal/tinted/tokyo-night-moon/ghostty) · [kitty](terminal/tinted/tokyo-night-moon/kitty.conf) · [Alacritty](terminal/tinted/tokyo-night-moon/alacritty.toml) · [WezTerm](terminal/tinted/tokyo-night-moon/wezterm.toml) |
| Tomorrow | `tomorrow` | Light | [desktop](previews/tinted/tomorrow-desktop.svg) · [terminal](previews/tinted/tomorrow-terminal.svg) | [Windows Terminal](terminal/tinted/tomorrow/windows-terminal.json) · [iTerm2](terminal/tinted/tomorrow/iterm2.itermcolors) · [Ghostty](terminal/tinted/tomorrow/ghostty) · [kitty](terminal/tinted/tomorrow/kitty.conf) · [Alacritty](terminal/tinted/tomorrow/alacritty.toml) · [WezTerm](terminal/tinted/tomorrow/wezterm.toml) |
| London Tube | `tube` | Dark | [desktop](previews/tinted/tube-desktop.svg) · [terminal](previews/tinted/tube-terminal.svg) | [Windows Terminal](terminal/tinted/tube/windows-terminal.json) · [iTerm2](terminal/tinted/tube/iterm2.itermcolors) · [Ghostty](terminal/tinted/tube/ghostty) · [kitty](terminal/tinted/tube/kitty.conf) · [Alacritty](terminal/tinted/tube/alacritty.toml) · [WezTerm](terminal/tinted/tube/wezterm.toml) |
| Twilight | `twilight` | Dark | [desktop](previews/tinted/twilight-desktop.svg) · [terminal](previews/tinted/twilight-terminal.svg) | [Windows Terminal](terminal/tinted/twilight/windows-terminal.json) · [iTerm2](terminal/tinted/twilight/iterm2.itermcolors) · [Ghostty](terminal/tinted/twilight/ghostty) · [kitty](terminal/tinted/twilight/kitty.conf) · [Alacritty](terminal/tinted/twilight/alacritty.toml) · [WezTerm](terminal/tinted/twilight/wezterm.toml) |
| Ultra Violet | `ultra-violet` | Dark | [desktop](previews/tinted/ultra-violet-desktop.svg) · [terminal](previews/tinted/ultra-violet-terminal.svg) | [Windows Terminal](terminal/tinted/ultra-violet/windows-terminal.json) · [iTerm2](terminal/tinted/ultra-violet/iterm2.itermcolors) · [Ghostty](terminal/tinted/ultra-violet/ghostty) · [kitty](terminal/tinted/ultra-violet/kitty.conf) · [Alacritty](terminal/tinted/ultra-violet/alacritty.toml) · [WezTerm](terminal/tinted/ultra-violet/wezterm.toml) |
| Unikitty Light | `unikitty-light` | Light | [desktop](previews/tinted/unikitty-light-desktop.svg) · [terminal](previews/tinted/unikitty-light-terminal.svg) | [Windows Terminal](terminal/tinted/unikitty-light/windows-terminal.json) · [iTerm2](terminal/tinted/unikitty-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/unikitty-light/ghostty) · [kitty](terminal/tinted/unikitty-light/kitty.conf) · [Alacritty](terminal/tinted/unikitty-light/alacritty.toml) · [WezTerm](terminal/tinted/unikitty-light/wezterm.toml) |
| UwUnicorn | `uwunicorn` | Dark | [desktop](previews/tinted/uwunicorn-desktop.svg) · [terminal](previews/tinted/uwunicorn-terminal.svg) | [Windows Terminal](terminal/tinted/uwunicorn/windows-terminal.json) · [iTerm2](terminal/tinted/uwunicorn/iterm2.itermcolors) · [Ghostty](terminal/tinted/uwunicorn/ghostty) · [kitty](terminal/tinted/uwunicorn/kitty.conf) · [Alacritty](terminal/tinted/uwunicorn/alacritty.toml) · [WezTerm](terminal/tinted/uwunicorn/wezterm.toml) |
| Valua | `valua` | Dark | [desktop](previews/tinted/valua-desktop.svg) · [terminal](previews/tinted/valua-terminal.svg) | [Windows Terminal](terminal/tinted/valua/windows-terminal.json) · [iTerm2](terminal/tinted/valua/iterm2.itermcolors) · [Ghostty](terminal/tinted/valua/ghostty) · [kitty](terminal/tinted/valua/kitty.conf) · [Alacritty](terminal/tinted/valua/alacritty.toml) · [WezTerm](terminal/tinted/valua/wezterm.toml) |
| Vibrant Ink | `vibrant-ink` | Dark | [desktop](previews/tinted/vibrant-ink-desktop.svg) · [terminal](previews/tinted/vibrant-ink-terminal.svg) | [Windows Terminal](terminal/tinted/vibrant-ink/windows-terminal.json) · [iTerm2](terminal/tinted/vibrant-ink/iterm2.itermcolors) · [Ghostty](terminal/tinted/vibrant-ink/ghostty) · [kitty](terminal/tinted/vibrant-ink/kitty.conf) · [Alacritty](terminal/tinted/vibrant-ink/alacritty.toml) · [WezTerm](terminal/tinted/vibrant-ink/wezterm.toml) |
| Warm Neon | `warm-neon` | Dark | [desktop](previews/tinted/warm-neon-desktop.svg) · [terminal](previews/tinted/warm-neon-terminal.svg) | [Windows Terminal](terminal/tinted/warm-neon/windows-terminal.json) · [iTerm2](terminal/tinted/warm-neon/iterm2.itermcolors) · [Ghostty](terminal/tinted/warm-neon/ghostty) · [kitty](terminal/tinted/warm-neon/kitty.conf) · [Alacritty](terminal/tinted/warm-neon/alacritty.toml) · [WezTerm](terminal/tinted/warm-neon/wezterm.toml) |
| Wez | `wez` | Dark | [desktop](previews/tinted/wez-desktop.svg) · [terminal](previews/tinted/wez-terminal.svg) | [Windows Terminal](terminal/tinted/wez/windows-terminal.json) · [iTerm2](terminal/tinted/wez/iterm2.itermcolors) · [Ghostty](terminal/tinted/wez/ghostty) · [kitty](terminal/tinted/wez/kitty.conf) · [Alacritty](terminal/tinted/wez/alacritty.toml) · [WezTerm](terminal/tinted/wez/wezterm.toml) |
| Wild Cherry | `wild-cherry` | Dark | [desktop](previews/tinted/wild-cherry-desktop.svg) · [terminal](previews/tinted/wild-cherry-terminal.svg) | [Windows Terminal](terminal/tinted/wild-cherry/windows-terminal.json) · [iTerm2](terminal/tinted/wild-cherry/iterm2.itermcolors) · [Ghostty](terminal/tinted/wild-cherry/ghostty) · [kitty](terminal/tinted/wild-cherry/kitty.conf) · [Alacritty](terminal/tinted/wild-cherry/alacritty.toml) · [WezTerm](terminal/tinted/wild-cherry/wezterm.toml) |
| Windows 10 | `windows-10` | Dark | [desktop](previews/tinted/windows-10-desktop.svg) · [terminal](previews/tinted/windows-10-terminal.svg) | [Windows Terminal](terminal/tinted/windows-10/windows-terminal.json) · [iTerm2](terminal/tinted/windows-10/iterm2.itermcolors) · [Ghostty](terminal/tinted/windows-10/ghostty) · [kitty](terminal/tinted/windows-10/kitty.conf) · [Alacritty](terminal/tinted/windows-10/alacritty.toml) · [WezTerm](terminal/tinted/windows-10/wezterm.toml) |
| Windows 95 | `windows-95` | Dark | [desktop](previews/tinted/windows-95-desktop.svg) · [terminal](previews/tinted/windows-95-terminal.svg) | [Windows Terminal](terminal/tinted/windows-95/windows-terminal.json) · [iTerm2](terminal/tinted/windows-95/iterm2.itermcolors) · [Ghostty](terminal/tinted/windows-95/ghostty) · [kitty](terminal/tinted/windows-95/kitty.conf) · [Alacritty](terminal/tinted/windows-95/alacritty.toml) · [WezTerm](terminal/tinted/windows-95/wezterm.toml) |
| Windows 95 Light | `windows-95-light` | Light | [desktop](previews/tinted/windows-95-light-desktop.svg) · [terminal](previews/tinted/windows-95-light-terminal.svg) | [Windows Terminal](terminal/tinted/windows-95-light/windows-terminal.json) · [iTerm2](terminal/tinted/windows-95-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/windows-95-light/ghostty) · [kitty](terminal/tinted/windows-95-light/kitty.conf) · [Alacritty](terminal/tinted/windows-95-light/alacritty.toml) · [WezTerm](terminal/tinted/windows-95-light/wezterm.toml) |
| Windows High Contrast Light | `windows-highcontrast-light` | Light | [desktop](previews/tinted/windows-highcontrast-light-desktop.svg) · [terminal](previews/tinted/windows-highcontrast-light-terminal.svg) | [Windows Terminal](terminal/tinted/windows-highcontrast-light/windows-terminal.json) · [iTerm2](terminal/tinted/windows-highcontrast-light/iterm2.itermcolors) · [Ghostty](terminal/tinted/windows-highcontrast-light/ghostty) · [kitty](terminal/tinted/windows-highcontrast-light/kitty.conf) · [Alacritty](terminal/tinted/windows-highcontrast-light/alacritty.toml) · [WezTerm](terminal/tinted/windows-highcontrast-light/wezterm.toml) |
| Windows NT | `windows-nt` | Dark | [desktop](previews/tinted/windows-nt-desktop.svg) · [terminal](previews/tinted/windows-nt-terminal.svg) | [Windows Terminal](terminal/tinted/windows-nt/windows-terminal.json) · [iTerm2](terminal/tinted/windows-nt/iterm2.itermcolors) · [Ghostty](terminal/tinted/windows-nt/ghostty) · [kitty](terminal/tinted/windows-nt/kitty.conf) · [Alacritty](terminal/tinted/windows-nt/alacritty.toml) · [WezTerm](terminal/tinted/windows-nt/wezterm.toml) |
| Wombat | `wombat` | Dark | [desktop](previews/tinted/wombat-desktop.svg) · [terminal](previews/tinted/wombat-terminal.svg) | [Windows Terminal](terminal/tinted/wombat/windows-terminal.json) · [iTerm2](terminal/tinted/wombat/iterm2.itermcolors) · [Ghostty](terminal/tinted/wombat/ghostty) · [kitty](terminal/tinted/wombat/kitty.conf) · [Alacritty](terminal/tinted/wombat/alacritty.toml) · [WezTerm](terminal/tinted/wombat/wezterm.toml) |
| Woodland | `woodland` | Dark | [desktop](previews/tinted/woodland-desktop.svg) · [terminal](previews/tinted/woodland-terminal.svg) | [Windows Terminal](terminal/tinted/woodland/windows-terminal.json) · [iTerm2](terminal/tinted/woodland/iterm2.itermcolors) · [Ghostty](terminal/tinted/woodland/ghostty) · [kitty](terminal/tinted/woodland/kitty.conf) · [Alacritty](terminal/tinted/woodland/alacritty.toml) · [WezTerm](terminal/tinted/woodland/wezterm.toml) |
| Yesterday | `yesterday` | Dark | [desktop](previews/tinted/yesterday-desktop.svg) · [terminal](previews/tinted/yesterday-terminal.svg) | [Windows Terminal](terminal/tinted/yesterday/windows-terminal.json) · [iTerm2](terminal/tinted/yesterday/iterm2.itermcolors) · [Ghostty](terminal/tinted/yesterday/ghostty) · [kitty](terminal/tinted/yesterday/kitty.conf) · [Alacritty](terminal/tinted/yesterday/alacritty.toml) · [WezTerm](terminal/tinted/yesterday/wezterm.toml) |

</details>
<!-- library:end -->

## Install a theme

Pick a theme from the library and use its plugin name in place of `<theme>`.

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

Every theme also works in Claude Code in a terminal.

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

| Surface | Themes |
| --- | --- |
| Claude desktop app | Yes |
| Claude mobile apps | Yes |
| Claude Code in a terminal | Yes, in the `/theme` picker, with matching terminal app colors |
| Editor extensions (VS Code, JetBrains) | No, the editor keeps its own colors |

Permission prompts always keep the app's own look.

## FAQ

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
Material, Nightfox, Atelier, Ashes and Brewer. See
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

They're free and open source under the MIT license. A theme only sets colors when a
session starts: it reads nothing, sends nothing and needs no account.

</details>

## Add a theme

The library grows one family at a time. To ask for a theme, open an issue with its VS Code
Marketplace or Open VSX link. [CONTRIBUTING.md](CONTRIBUTING.md) explains which themes can
be added and how each one is made.

## License

[MIT](LICENSE)
