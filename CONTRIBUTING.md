# Contributing

There are two ways to add to Claude Themes:

- **[Add your theme](#add-your-theme)** to the [creators' gallery](https://claude-themes.skynettheone.me/creators/).
  It stays in your own repository. We show it with your name and send people to you.
- **[Request a color theme](#request-a-color-theme)** for our own color library, which is made
  from VS Code palettes.

## Add your theme

You need a Claude Code theme in a public GitHub repository, and one small file here.

1. Create `creators/<your-github-login>/<your-theme>/theme.json`, all in lowercase. You can do
   it [on GitHub](https://github.com/Skynettheone/claude-themes/new/main/creators), which makes
   a fork for you.
2. Copy this example and change it:

   ```json
   {
     "name": "Tide Line",
     "description": "A low view from the beach that follows your clock.",
     "creator": { "name": "winchxyz", "github": "winchxyz" },
     "repo": "winchxyz/backdropkit",
     "path": "docs/themes/tide-line.zip",
     "commit": "bfd77ac1f383dfc7724eca60c8420fd2c664b5c0",
     "license": "MIT",
     "motion": "animated",
     "appearance": "both",
     "platforms": ["desktop"],
     "moods": ["calm", "nature"],
     "install": { "link": "https://winchxyz.github.io/backdropkit/" },
     "access": ["look", "session", "chat"],
     "checked": "2026-12-23",
     "preview": "creator",
     "addedBy": "creator"
   }
   ```

3. Add [a picture](#pictures) if you like.
4. Open a pull request. Checks run on their own and say what to change if something is wrong.
   Then a person looks at the theme before it goes live.

### The fields

| Field | What to write |
| --- | --- |
| `name` | The theme's name, up to 40 characters |
| `description` | One sentence, up to 160 characters |
| `creator` | Your `name` and `github` login, and a `url` if you have a site |
| `collection` | Optional. The set the theme belongs to |
| `repo` | Your repository, as `owner/name` |
| `path` | The plugin's folder or zip file in the repository. Leave it out if the plugin is at the top |
| `commit` | The full 40-character commit you want checked, from your main branch |
| `license` | The license's [SPDX name](https://spdx.org/licenses/), such as `MIT`, or `none` |
| `motion` | `animated` or `still` |
| `appearance` | `dark`, `light` or `both` |
| `platforms` | `desktop`, `terminal` or both |
| `moods` | One to three of `calm`, `focus`, `nature`, `space`, `city`, `retro`, `playful`, `seasonal` |
| `install` | Either `command` or `link`. See below |
| `access` | What the theme's code can reach. See below |
| `checked` | Today's date, as `2026-12-31` |
| `preview` | Only with a picture: `creator` if you made it and let us show it, or `license` if the license covers it |
| `previewShows` | Optional. `app` if the picture already has a chat in it, so we don't draw ours on top |
| `addedBy` | `creator` |

**Install.** If your repository is a plugin marketplace, use
`{ "command": "claude plugin install <plugin> --marketplace <owner/name>" }`. If people also
need to run a slash command afterward, add it as `"then": "/your-command"`. For any other
steps, use `{ "link": "https://…" }` with a page that explains them.

### Pictures

Pictures are optional. Without one, the site shows a card with your theme's name.

- `preview.webp` is a still of your scene: exactly 1280 x 800, up to 300 KB.
- `preview.svg` makes it move: up to 200 KB, and it needs `preview.webp` beside it. It may hold
  shapes and motion only, so no scripts, outside files, embedded pictures or CDATA sections.

### What it can access

A theme is code, so its page tells people what that code can reach. The check reads it with
`claude plugin validate` and never runs it. If `access` is wrong or you aren't sure, the check
prints the right line for you to copy.

| Name | Meaning |
| --- | --- |
| `look` | Changes how Claude Code looks |
| `session` | Sees session details, such as token use, model or folder name |
| `chat` | Takes part in your chat, and could see or change what happens there |
| `skills` | Adds skills, commands, agents or tools for Claude |
| `files` | Reads files, settings or environment variables |
| `run` | Writes files or runs programs |
| `network` | Connects to the internet |
| `unknown` | Part of it can't be read automatically, so we have to look at it first |

### What we can't list

- Characters, films, games or brands you don't own
- Themes that patch the Claude app or add extensions to it
- Copies of someone else's theme
- Themes that hide what their code does

So that people install exactly what was checked, a plugin also can't:

- install other plugins through `dependencies`
- contain links to other files or folders
- get hooks or servers from its entry in `marketplace.json`; put them in the plugin itself

### Check it yourself

You need Node.js 22 or newer and Claude Code.

```bash
cd website
npm ci
npm run check:creators -- <your-github-login>/<your-theme>
npm run dev
```

### Update your theme

Open a pull request that changes `commit` and `checked`. Your page always links to your
repository, so people get your latest version even before you do.

### Correct or remove a listing

Some themes here were added by us, with credit, because their license allows it. If one is
yours, [open a request](https://github.com/Skynettheone/claude-themes/issues/new?template=listing.yml)
or a pull request to take it over, correct it or remove it. You don't need to give a reason.

## Request a color theme

The color library is a set of themes grouped into families. Each one is a Claude Code plugin,
made from a VS Code theme's own colors and listed in the marketplace file at
`.claude-plugin/marketplace.json`.

[Open a request](https://github.com/Skynettheone/claude-themes/issues/new?template=color-theme.yml) with:

- the theme's name and its VS Code Marketplace or Open VSX link,
- which variants you'd like (for example dark and light),
- the theme's license.

Themes need a license that allows reuse, such as MIT. Themes under GPL, commercial or
missing licenses can't be added. base16 and base24 palettes are welcome too: add them to
[Tinted Theming's schemes](https://github.com/tinted-theming/schemes) and they join the
library on its next update. Variants that only change italics or borders aren't added
separately, since their colors are the same.

## How a color theme is made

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
- The terminal theme uses the [documented Claude Code color tokens](https://code.claude.com/docs/en/terminal-config)
  and the theme's own colors: accent, text, status, diff, message and subagent colors.
  Each color is checked against the theme's background: text at 4.5:1 or better, accents
  and muted text at 3:1, and text on diff lines and your messages at 4.5:1. The
  colorblind themes start from Claude Code's daltonized presets.
- The terminal app color schemes use the theme's own 16 terminal colors, background,
  foreground, cursor and selection.

### More VS Code themes from Open VSX

The library also takes popular VS Code themes straight from Open VSX. An extension is picked
when it has a permissive license on Open VSX and on its GitHub repository (a copyleft or unclear
license on either side leaves it out), at least 1,000 downloads, and at most 12 color variants,
so real theme families come in and bulk theme packs don't. Each is pinned to a version and
listed with its license in `THIRD_PARTY_NOTICES.md`. Themes named after Claude or Anthropic
are left out, since they would pass as Anthropic's own.

### Palettes from Tinted Theming

base16 and base24 palettes are read by their slot meanings (background, text, comments, red,
orange, yellow, green, cyan, blue, magenta) and go through the same steps. To keep the library
worth browsing, a palette or an Open VSX theme is left out when:

- the library already has that theme from its official source, or another palette with nearly
  the same colors,
- it would need more than small changes to be readable in the desktop app (main text or the
  chat brightened or darkened, or more than three adjustments), or
- its terminal colors don't pass the checks above.

## A color theme's files

```
themes/<family>/<theme>/
  .claude-plugin/
    plugin.json        name, version, description, license
    icon.png           512 x 512 swatch of the theme
  hooks/
    hooks.json         { "modules": ["./register.ts"] }
    register.ts        the desktop palette, applied at session.start with $.theme.set
  themes/
    <theme>.json       the terminal theme Claude Code lists in /theme
terminal/<family>/<theme>/
  windows-terminal.json, iterm2.itermcolors, ghostty, kitty.conf, alacritty.toml, wezterm.toml
previews/<family>/
  <theme>-desktop.svg  the theme in the Claude desktop app
  <theme>-terminal.svg the theme in a Claude Code terminal session
packs/terminal-themes/ every terminal theme in one plugin
```

## Try a color theme before installing it

```bash
claude --plugin-dir themes/<family>/<theme>
```

Then look at it in a new session in the desktop app, with a long code block and at a
larger text size. In a terminal, set the terminal to the theme's matching color scheme,
open `/theme` and pick the theme.

## Report a problem

For a color theme, open an issue with the theme's plugin name, whether you use the desktop app
or the terminal (and which terminal app), and a screenshot of what looks wrong.

For a creator's theme, ask in the creator's repository, which its page links to. If the listing
itself is wrong, [tell us](https://github.com/Skynettheone/claude-themes/issues/new?template=listing.yml).

## Commits

Use one-line [Conventional Commits](https://www.conventionalcommits.org/), such as
`feat(creators): add tide line`, `feat(themes): add solarized family` or `fix(noctis): raise muted text contrast`.
