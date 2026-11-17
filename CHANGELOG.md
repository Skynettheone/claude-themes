# Changelog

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
