# Contributing

Claude Themes is a library of themes grouped into families. Each theme is one Claude Code
plugin, listed in the marketplace file at `.claude-plugin/marketplace.json`.

## Layout

```
.claude-plugin/marketplace.json   every theme in the library
themes/
  <family>/
    <theme>/
      .claude-plugin/
        plugin.json        name, version, description, license
        icon.png           512 x 512 swatch of the theme
      hooks/
        hooks.json         { "modules": ["./register.ts"] }
        register.ts        the palette, applied at session.start with $.theme.set
        make-colors.js     color helper from Claude Code's plugin-authoring skill
        make-colors.d.ts   its types
      preview.svg          the theme shown in the app, for the README
scripts/
  build-github-themes.py   builds the GitHub family from its source palettes
  make-art.py              draws each theme's icon and preview
```

Theme names are lowercase letters, digits and hyphens, and start with the family name,
such as `github-dark-dimmed`.

## Add a theme

1. Copy the closest theme folder to `themes/<family>/<theme>/`.
2. In `hooks/register.ts`, set `id`, `label`, `codeTheme` and the colors:
   - `surface-0` is the page and the darkest surface; `surface-1`, `surface-2` and
     `surface-3` (cards, panels, menus) are as light or lighter. In light mode
     `surface-2` and `surface-3` must match.
   - `text-primary`, `text-secondary` and `text-muted`, strongest first.
   - `roles`: `accent`, `danger` (a red), `success` (a green), `warning` (an amber) and
     `pro` (often a purple). Code is colored from these.
   - `git`: `added`, `removed`, `modified`, `merged`, `closed`, `conflicting` and `draft`.
   - Use `only: 'dark'` or `only: 'light'` for a single-mode theme, or give both `light`
     and `dark` halves for one that follows the system. Add `contrast: 'more'` for a
     high-contrast theme.
   - Every color is six-digit hex. Don't write the app's color names by hand: `makeColors`
     turns these few colors into the full set.
3. Set `name` and `description` in `.claude-plugin/plugin.json`.
4. Add the theme to `.claude-plugin/marketplace.json`, to its family's table and a
   collapsible section in `README.md`, and to `CHANGELOG.md`.
5. Draw its icon and preview with `scripts/make-art.py` (see the script for its input).

## Add a family

Add a folder under `themes/`, a row to the family index in `README.md`, a section with
the family's table and themes, and a link in the README's contents. A family built from a
source palette can have its own build script in `scripts/`.

## Check a theme

`makeColors` lists contrast problems. A line starting with `Desktop won't paint this
theme` must be fixed, because the app then ignores the whole theme; the usual cause is
muted text that is too faint on the card or menu colors. Other lines still paint, so treat
them as guidance.

```bash
claude plugin validate .
claude plugin validate themes/<family>/<theme>
```

Try a theme from a local copy before publishing it:

```bash
claude --plugin-dir themes/<family>/<theme>
```

Then look at it in a new session in the desktop app, with a long code block and at a
larger text size.

## Keep it your own

Take a palette's colors and spirit, never a company's logo, artwork or font.

## Commits

Use one-line [Conventional Commits](https://www.conventionalcommits.org/), such as
`feat(themes): add solarized family` or `fix(github): raise dimmed text contrast`.
