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
missing licenses can't be added. Variants that only change italics or borders aren't added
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

## A theme's files

```
themes/<family>/<theme>/
  .claude-plugin/
    plugin.json        name, version, description, license
    icon.png           512 x 512 swatch of the theme
  hooks/
    hooks.json         { "modules": ["./register.ts"] }
    register.ts        the palette, applied at session.start with $.theme.set
    make-colors.js     color helper from Claude Code's plugin-authoring skill
    make-colors.d.ts   its types
  preview.svg          the theme drawn in the Claude desktop app, for the README
```

## Try a theme before installing it

```bash
claude --plugin-dir themes/<family>/<theme>
```

Then look at it in a new session in the desktop app, with a long code block and at a
larger text size.

## Report a problem

Open an issue with the theme's plugin name, whether you use the desktop or mobile app, and
a screenshot of what looks wrong.

## Commits

Use one-line [Conventional Commits](https://www.conventionalcommits.org/), such as
`feat(themes): add solarized family` or `fix(noctis): raise muted text contrast`.
