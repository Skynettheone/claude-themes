# Contributing

Claude Themes is a library of themes grouped into families. Each theme is one Claude Code
plugin, built from a VS Code theme's own colors and listed in the marketplace file at
`.claude-plugin/marketplace.json`.

## Layout

```
.claude-plugin/marketplace.json   every theme in the library (generated)
scripts/
  catalog.json                    every family, its pinned source and its themes
  fetch-sources.py                downloads the pinned sources
  build-themes.py                 builds every theme and the files that list them
  check-themes.mjs                asks the color helper whether the app will paint each theme
  make-art.py                     draws each theme's icon and preview
themes/
  <family>/
    <theme>/
      .claude-plugin/
        plugin.json               name, version, description, license
        icon.png                  512 x 512 swatch of the theme
      hooks/
        hooks.json                { "modules": ["./register.ts"] }
        register.ts               the palette, applied at session.start with $.theme.set
        make-colors.js            color helper from Claude Code's plugin-authoring skill
        make-colors.d.ts          its types
      preview.svg                 the theme drawn in the Claude desktop app, for the README
```

Everything under `themes/`, the marketplace file, the README's library section, `llms.txt`
and `THIRD_PARTY_NOTICES.md` are generated: change `scripts/catalog.json` or the scripts,
then build.

## Add a family or a theme

1. Pick a VS Code theme under a license that allows reuse, such as MIT. Leave out themes
   under GPL, commercial or missing licenses.
2. Add the family to `scripts/catalog.json`:
   - `id` (the folder name), `name`, `blurb`, `repo` and `license`.
   - `source`: where the theme's package comes from, pinned to a version:
     `openvsx` (Open VSX), `marketplace` (VS Code Marketplace) or `vscode-repo`
     (VS Code's built-in themes).
   - `themes`: each theme's `plugin` name (lowercase, starting with the family's name),
     its VS Code `label`, the theme `file` inside the package, a `code` highlighting theme
     where the app offers one, and a one-line `note`.
   - Leave out variants that only change italics or borders: their colors are the same.
3. Build (below), then add the family's name to the FAQ list in `README.md` and note it in
   `CHANGELOG.md`.

## Build

```bash
python -I scripts/fetch-sources.py <cache-dir>
python -I scripts/build-themes.py <cache-dir> <make-colors-folder>
python -I scripts/make-art.py .
claude plugin validate .
```

`<make-colors-folder>` holds `make-colors.js` and `make-colors.d.ts` from Claude Code's
plugin-authoring skill.

### How colors are mapped

- Dark themes are layered the way VS Code draws them: the darkest of the sidebar, activity
  bar and editor colors is the window chrome (`surface-0`), the editor color is the chat
  and panels (`surface-1`, `surface-2`), and the widget color is menus and popovers
  (`surface-3`).
- Light themes put the gray sidebar color under white content.
- Text is the editor's text color and the theme's description color, strongest first.
  Accent, danger, success, warning and the git colors come from the theme's link, error,
  git decoration and terminal colors.
- Translucent colors are blended over the editor color, as VS Code shows them.

### Contrast

`makeColors` lists contrast problems. When a line starts with
`Desktop won't paint this theme`, the app would ignore the whole theme, so the build brightens
the muted text (or settles the menu color) one step at a time until the app accepts it,
and prints what it changed. Other lines still paint, so the build leaves them alone.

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
`feat(themes): add solarized family` or `fix(noctis): raise muted text contrast`.
