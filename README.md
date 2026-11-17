<h1 align="center">Claude Themes</h1>
<p align="center">Color themes for the Claude desktop and mobile apps, installed as Claude Code plugins.</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/version-0.1.0-blue" alt="0.1.0">
  <img src="https://img.shields.io/badge/themes-4-238636" alt="4 themes">
  <img src="https://img.shields.io/badge/Claude_Code-plugin_marketplace-d97757" alt="Claude Code plugin marketplace">
</p>
<p align="center"><a href="#themes">Themes</a> · <a href="#install">Install</a> · <a href="#switch-or-remove-a-theme">Switch or remove</a> · <a href="CONTRIBUTING.md">Add a theme</a></p>

**Claude Themes** is a growing collection of color themes for the Claude desktop
and mobile apps. Each theme is its own small plugin, so you install only the one
you want. It recolors the whole conversation view: pages, cards, menus, text, the
accent and status colors, git badges, and code highlighting.

The collection starts with the **GitHub** family: GitHub's own light, dark and
dark dimmed colors, plus one that follows your system's light or dark setting.

## Themes

| Theme | Plugin | Mode | Code highlighting |
| --- | --- | --- | --- |
| GitHub | `github-auto` | Light and dark, follows your system | GitHub Light / GitHub Dark |
| GitHub Light | `github-light` | Light only | GitHub Light |
| GitHub Dark | `github-dark` | Dark only | GitHub Dark |
| GitHub Dark Dimmed | `github-dark-dimmed` | Dark only | GitHub Dark Dimmed |

### GitHub (`github-auto`)

![GitHub theme palette, light and dark halves](themes/github-auto/preview.svg)

### GitHub Light (`github-light`)

![GitHub Light theme palette](themes/github-light/preview.svg)

### GitHub Dark (`github-dark`)

![GitHub Dark theme palette](themes/github-dark/preview.svg)

### GitHub Dark Dimmed (`github-dark-dimmed`)

![GitHub Dark Dimmed theme palette](themes/github-dark-dimmed/preview.svg)

## Install

Pick **one** theme and swap `github-dark` below for its plugin name from the table.

At the prompt of a Claude Code terminal session:

```
/plugin install github-dark --marketplace Skynettheone/claude-themes
```

From a shell:

```bash
claude plugin install github-dark --marketplace Skynettheone/claude-themes
```

Answer `y` to add the `Skynettheone/claude-themes` marketplace, then press Enter to
install at the **user** scope, so the theme applies to every session.

**In the Claude desktop app**, where `/plugin` doesn't run: click **+** next to the
prompt box, then **Plugins**, **Add marketplace** with `Skynettheone/claude-themes`,
then **Add plugin** and pick a theme.

The theme is applied when a session starts, so open a new session to see it.
A theme installed from a terminal at the user scope also loads in the desktop
app's Code sessions.

## Switch or remove a theme

Install one theme at a time: each one sets the whole look, and the last one
loaded wins. To switch, uninstall the current theme and install another.

```bash
claude plugin uninstall github-dark
```

Uninstalling returns the app to its own colors in new sessions.

## Where themes show

Themes are drawn by the Claude **desktop** and **mobile** apps. The terminal and
editor extensions keep their own colors. Permission prompts always keep the
app's own look.

## Contributing

Want a theme added? See [CONTRIBUTING.md](CONTRIBUTING.md) for how each theme is
built and checked.

## Credits

The GitHub themes use the color values of GitHub's open-source
[Primer](https://primer.style) design system (MIT). This project is not
affiliated with or endorsed by GitHub. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

[MIT](LICENSE)
