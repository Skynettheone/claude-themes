<h1 align="center">Claude Themes</h1>
<p align="center"><b>A library of color themes for Claude.</b><br>Restyle the Claude desktop and mobile apps with one command.</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/version-0.2.1-blue" alt="Version 0.2.1">
  <img src="https://img.shields.io/badge/themes-10-238636" alt="10 themes">
  <img src="https://img.shields.io/badge/Claude_Code-plugin_marketplace-d97757" alt="Claude Code plugin marketplace">
</p>
<p align="center"><a href="#browse-the-library">Browse</a> · <a href="#install-a-theme">Install</a> · <a href="#switch-or-remove-a-theme">Switch or remove</a> · <a href="#faq">FAQ</a> · <a href="CONTRIBUTING.md">Add a theme</a></p>

<p align="center">
  <img src="themes/github/github-dark-default/preview.svg" alt="GitHub Dark Default theme for Claude: the desktop app with a session list, a conversation, a code block and the prompt box" width="880">
</p>

**Claude Themes** is an open-source library of color themes for the **Claude desktop
app** and the **Claude mobile apps**. Each theme is a small **Claude Code plugin**: install
one and it recolors the whole app, including the page, cards, menus, text, accent and
status colors, git badges and **code syntax highlighting**. There are dark themes, light
themes, high-contrast themes and colorblind-friendly themes, and every theme is free under
the MIT license.

## Contents

- [Browse the library](#browse-the-library)
  - [GitHub](#github)
- [Install a theme](#install-a-theme)
- [Switch or remove a theme](#switch-or-remove-a-theme)
- [Where themes show](#where-themes-show)
- [FAQ](#faq)
- [Add a theme](#add-a-theme)
- [License](#license)

## Browse the library

Themes are grouped into families. Open a theme to see it in the app and copy its install
command.

| Family | Themes | Dark | Light | Follows system | High contrast | Colorblind |
| --- | --- | :---: | :---: | :---: | :---: | :---: |
| [GitHub](#github) | 10 | 5 | 4 | 1 | 2 | 2 |

### GitHub

The full GitHub color family, as in GitHub's own editor themes.

| Theme | Plugin | Mode |
| --- | --- | --- |
| GitHub Auto | `github-auto` | Light and dark, follows your system |
| GitHub Dark Default | `github-dark-default` | Dark |
| GitHub Dark Dimmed | `github-dark-dimmed` | Dark, softer |
| GitHub Dark High Contrast | `github-dark-high-contrast` | Dark, high contrast |
| GitHub Dark Colorblind | `github-dark-colorblind` | Dark, colorblind-friendly |
| GitHub Dark | `github-dark` | Dark, classic |
| GitHub Light Default | `github-light-default` | Light |
| GitHub Light High Contrast | `github-light-high-contrast` | Light, high contrast |
| GitHub Light Colorblind | `github-light-colorblind` | Light, colorblind-friendly |
| GitHub Light | `github-light` | Light, classic |

<details>
<summary><b>GitHub Auto</b> · <code>github-auto</code> · light and dark, follows your system</summary>

<br>

GitHub Light Default by day and GitHub Dark Default by night: the app switches with your
system's light or dark setting.

<p align="center">
  <img src="themes/github/github-auto/preview.svg" alt="GitHub Auto theme for Claude in light and dark mode" width="880">
</p>

```bash
claude plugin install github-auto --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Default</b> · <code>github-dark-default</code> · dark</summary>

<br>

GitHub's current dark theme: near-black canvas, crisp white text and bright blue accents.

<p align="center">
  <img src="themes/github/github-dark-default/preview.svg" alt="GitHub Dark Default theme for Claude" width="880">
</p>

```bash
claude plugin install github-dark-default --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Dimmed</b> · <code>github-dark-dimmed</code> · dark, softer</summary>

<br>

A slate-gray dark theme with lower contrast, easier on the eyes for long sessions.

<p align="center">
  <img src="themes/github/github-dark-dimmed/preview.svg" alt="GitHub Dark Dimmed theme for Claude" width="880">
</p>

```bash
claude plugin install github-dark-dimmed --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark High Contrast</b> · <code>github-dark-high-contrast</code> · dark, high contrast</summary>

<br>

The strongest dark contrast in the family, with stronger borders and focus rings.

<p align="center">
  <img src="themes/github/github-dark-high-contrast/preview.svg" alt="GitHub Dark High Contrast theme for Claude" width="880">
</p>

```bash
claude plugin install github-dark-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark Colorblind</b> · <code>github-dark-colorblind</code> · dark, colorblind-friendly</summary>

<br>

Made for red-green color blindness: blue marks what's added and orange marks what's
removed.

<p align="center">
  <img src="themes/github/github-dark-colorblind/preview.svg" alt="GitHub Dark Colorblind theme for Claude" width="880">
</p>

```bash
claude plugin install github-dark-colorblind --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Dark</b> · <code>github-dark</code> · dark, classic</summary>

<br>

GitHub's classic dark theme, with its warmer charcoal gray.

<p align="center">
  <img src="themes/github/github-dark/preview.svg" alt="GitHub Dark classic theme for Claude" width="880">
</p>

```bash
claude plugin install github-dark --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light Default</b> · <code>github-light-default</code> · light</summary>

<br>

GitHub's current light theme: white cards on a soft gray page, with blue accents.

<p align="center">
  <img src="themes/github/github-light-default/preview.svg" alt="GitHub Light Default theme for Claude" width="880">
</p>

```bash
claude plugin install github-light-default --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light High Contrast</b> · <code>github-light-high-contrast</code> · light, high contrast</summary>

<br>

The strongest light contrast in the family, with near-black text and stronger borders.

<p align="center">
  <img src="themes/github/github-light-high-contrast/preview.svg" alt="GitHub Light High Contrast theme for Claude" width="880">
</p>

```bash
claude plugin install github-light-high-contrast --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light Colorblind</b> · <code>github-light-colorblind</code> · light, colorblind-friendly</summary>

<br>

Made for red-green color blindness: blue marks what's added and orange marks what's
removed.

<p align="center">
  <img src="themes/github/github-light-colorblind/preview.svg" alt="GitHub Light Colorblind theme for Claude" width="880">
</p>

```bash
claude plugin install github-light-colorblind --marketplace Skynettheone/claude-themes
```

</details>

<details>
<summary><b>GitHub Light</b> · <code>github-light</code> · light, classic</summary>

<br>

GitHub's classic light theme.

<p align="center">
  <img src="themes/github/github-light/preview.svg" alt="GitHub Light classic theme for Claude" width="880">
</p>

```bash
claude plugin install github-light --marketplace Skynettheone/claude-themes
```

</details>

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

The theme is applied when a session starts, so open a new session to see it.

## Switch or remove a theme

Use one theme at a time: each theme sets the whole look, and the last one loaded wins.
To switch, remove the current theme and install another.

```bash
claude plugin uninstall <theme>
```

New sessions then go back to the app's own colors.

## Where themes show

| Surface | Themes |
| --- | --- |
| Claude desktop app | Yes |
| Claude mobile apps | Yes |
| Claude Code in a terminal | No, the terminal keeps its own colors |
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
<summary><b>Is there a GitHub dark theme for Claude?</b></summary>

<br>

Yes. `github-dark-default` matches GitHub's current dark theme, `github-dark-dimmed` is
its softer variant, and `github-dark` is the classic one. `github-auto` switches between
GitHub's light and dark themes with your system.

</details>

<details>
<summary><b>Are there high-contrast or colorblind-friendly themes?</b></summary>

<br>

Yes. The high-contrast themes (`github-dark-high-contrast`, `github-light-high-contrast`)
also ask the app for stronger borders and focus rings. The colorblind themes
(`github-dark-colorblind`, `github-light-colorblind`) use blue and orange instead of
green and red.

</details>

<details>
<summary><b>Do the themes change code highlighting?</b></summary>

<br>

Yes. Each theme picks a matching code highlighting theme, and the app colors code from the
theme's accent and status colors.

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

No. Themes are drawn by the Claude desktop and mobile apps. Claude Code in a terminal and
the editor extensions keep their own colors.

</details>

<details>
<summary><b>Are the themes free? Do they collect data?</b></summary>

<br>

They're free and open source under the MIT license. A theme only sets colors when a
session starts: it reads nothing, sends nothing and needs no account.

</details>

## Add a theme

The library grows one family at a time. To add a theme or a whole family, see
[CONTRIBUTING.md](CONTRIBUTING.md): it covers the folder layout, the color fields, the
contrast checks and how to preview a theme before publishing it.

## License

[MIT](LICENSE)
