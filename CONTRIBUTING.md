# Contributing

Each theme is one Claude Code plugin under `themes/<name>/`, listed in the
marketplace file at `.claude-plugin/marketplace.json`.

## Layout of a theme

```
themes/<name>/
  .claude-plugin/
    plugin.json        name, version, description, license
    icon.png           512 x 512 swatch of the theme
  hooks/
    hooks.json         { "modules": ["./register.ts"] }
    register.ts        the palette, applied at session.start with $.theme.set
    make-colors.js     the color helper from Claude Code's plugin-authoring skill
    make-colors.d.ts   its types
  preview.svg          the swatch shown in the README
```

## Adding a theme

1. Copy the closest existing theme folder to `themes/<name>/`. Use lowercase
   letters, digits and hyphens for `<name>`.
2. In `hooks/register.ts`, change `id`, `label`, `codeTheme` and the colors:
   - `surface-0` is the page and the darkest surface; `surface-1`, `surface-2`
     and `surface-3` (cards, panels, menus) are as light or lighter.
     In light mode `surface-2` and `surface-3` must match.
   - `text-primary`, `text-secondary` and `text-muted`, strongest first.
   - `roles`: `accent`, `danger` (a red), `success` (a green), `warning`
     (an amber) and `pro` (often a purple).
   - `git`: `added`, `removed`, `modified`, `merged`, `closed`, `conflicting`
     and `draft`.
   - Use `only: 'dark'` or `only: 'light'` for a single-mode theme, or give both
     `light` and `dark` halves for one that follows the system.
   - Every color is six-digit hex. Don't write the app's color names by hand:
     `makeColors` turns these few colors into the full set.
3. Update `name` and `description` in `.claude-plugin/plugin.json`.
4. Add the theme to `.claude-plugin/marketplace.json` and to the table in
   `README.md`, and note it in `CHANGELOG.md`.
5. Check it (below), then try it in the desktop app in a new session, with a
   long code block and at a larger text size.

## Checking a theme

`makeColors` lists contrast problems. A line starting with
`Desktop won't paint this theme` must be fixed, because the app then ignores the
whole theme; the usual cause is a dark-mode `surface-3` that is too light. Other
lines still paint, so treat them as guidance.

```bash
claude plugin validate .
claude plugin validate themes/<name>
```

To try a theme from a local copy before it is published:

```bash
claude --plugin-dir themes/<name>
```

## Keep it your own

Take a palette's colors and spirit, never a company's logo, artwork or font.
Credit open-source palettes in `THIRD_PARTY_NOTICES.md`.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/), for example
`feat(themes): add solarized-dark` or `fix(github-dark): raise menu contrast`.
