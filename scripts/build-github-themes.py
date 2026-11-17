"""Builds every claude-themes GitHub theme from the official GitHub VS Code theme files.

Usage: python -I scripts/build-github-themes.py <vsix-themes-folder> <repo-root> <make-colors-folder>

<vsix-themes-folder> holds the themes/*.json files from the GitHub Theme extension package
(GitHub.github-vscode-theme on Open VSX); <make-colors-folder> holds make-colors.js and
make-colors.d.ts from Claude Code's plugin-authoring skill.
"""
import json
import shutil
import sys
from pathlib import Path

SRC, ROOT, HELPER = (Path(a) for a in sys.argv[1:4])
VERSION = "0.2.0"

# plugin name -> (VS Code file, VS Code label, mode, code theme, contrast, blurb)
THEMES = {
    "github-light-default": ("light-default", "GitHub Light Default", "light", "github-light-default", None,
                             "GitHub's current light theme."),
    "github-light-high-contrast": ("light-high-contrast", "GitHub Light High Contrast", "light", "github-light-high-contrast", "more",
                                   "GitHub's light theme with the strongest contrast."),
    "github-light-colorblind": ("light-colorblind", "GitHub Light Colorblind", "light", "github-light-colorblind", None,
                                "GitHub's light theme for red-green color blindness: blue for added, orange for removed."),
    "github-dark-default": ("dark-default", "GitHub Dark Default", "dark", "github-dark-default", None,
                           "GitHub's current dark theme."),
    "github-dark-high-contrast": ("dark-high-contrast", "GitHub Dark High Contrast", "dark", "github-dark-high-contrast", "more",
                                  "GitHub's dark theme with the strongest contrast."),
    "github-dark-colorblind": ("dark-colorblind", "GitHub Dark Colorblind", "dark", "github-dark-colorblind", None,
                               "GitHub's dark theme for red-green color blindness: blue for added, orange for removed."),
    "github-dark-dimmed": ("dark-dimmed", "GitHub Dark Dimmed", "dark", "github-dark-dimmed", None,
                           "GitHub's softer, lower-contrast dark theme."),
    "github-light": ("light", "GitHub Light", "light", "github-light", None,
                     "GitHub's classic light theme, from before the Default themes."),
    "github-dark": ("dark", "GitHub Dark", "dark", "github-dark", None,
                    "GitHub's classic dark theme, from before the Default themes."),
}
AUTO = ("github-auto", "GitHub Auto", ("github-light-default", "github-dark-default"),
        "GitHub Light Default and GitHub Dark Default together, following your system's light or dark setting.")


# Dark Dimmed's text (#adbac7 / #768390) is too faint for the desktop app to paint, so its
# text moves one step brighter on GitHub's own Dark Dimmed gray scale.
TEXT_OVERRIDES = {"dark-dimmed": ("#cdd9e5", "#909dab")}
FLAT_CARDS = set()


def full_hex(value):
    v = value.lower()
    if len(v) == 4:
        v = "#" + "".join(ch * 2 for ch in v[1:])
    return v[:7]


def mix(a, b, t=0.5):
    ca = [int(a[i : i + 2], 16) for i in (1, 3, 5)]
    cb = [int(b[i : i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(ca, cb))


def lum(h):
    def ch(c):
        c /= 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (int(h[i : i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def palette(file, mode):
    """The few colors makeColors needs, read from a VS Code theme's UI colors."""
    raw = json.load(open(SRC / f"{file}.json", encoding="utf-8"))["colors"]
    c = {k: full_hex(v) for k, v in raw.items() if isinstance(v, str) and v.startswith("#")}
    editor, side, widget = c["editor.background"], c["sideBar.background"], c["editorWidget.background"]
    if mode == "light":
        # The page is the darkest surface: GitHub's light gray sidebar, with white cards on it.
        page = min((editor, side), key=lum)
        card = max((editor, side), key=lum)
        surfaces = {"surface-0": page, "surface-1": card, "surface-2": card, "surface-3": card}
    else:
        # The page is the editor; cards and menus are the overlay color GitHub uses for widgets.
        card = max((widget, c.get("dropdown.background", widget)), key=lum)
        if lum(card) < lum(editor) or file in FLAT_CARDS:
            card = editor
        surfaces = {"surface-0": editor, "surface-1": card, "surface-2": card, "surface-3": card}
    primary, muted = TEXT_OVERRIDES.get(file, (c["editor.foreground"], c["descriptionForeground"]))
    warning = c.get("editorWarning.foreground") if file in ("light", "dark") else c["gitDecoration.modifiedResourceForeground"]
    return {
        "anchors": {**surfaces, "text-primary": primary, "text-secondary": mix(primary, muted), "text-muted": muted},
        "roles": {
            "accent": c["textLink.foreground"],
            "danger": c["errorForeground"],
            "success": c["gitDecoration.addedResourceForeground"],
            "warning": warning,
            "pro": c["terminal.ansiMagenta"],
        },
        "git": {
            "added": c["gitDecoration.addedResourceForeground"],
            "removed": c["gitDecoration.deletedResourceForeground"],
            "modified": c["gitDecoration.modifiedResourceForeground"],
            "merged": c["terminal.ansiMagenta"],
            "closed": c["gitDecoration.deletedResourceForeground"],
            "conflicting": c["gitDecoration.conflictingResourceForeground"],
            "draft": c["gitDecoration.ignoredResourceForeground"],
        },
    }


def ts_obj(d, indent):
    pad = " " * indent
    lines = ["{"]
    for k, v in d.items():
        key = f"'{k}'" if "-" in k else k
        lines.append(f"{pad}  {key}: '{v}',")
    lines.append(f"{pad}}}")
    return "\n".join(lines)


def mode_block(p, indent, with_roles):
    pad = " " * indent
    parts = [f"{pad}  gray: {{", f"{pad}    anchors: {ts_obj(p['anchors'], indent + 4)},", f"{pad}  }},"]
    if with_roles:
        parts.insert(0, f"{pad}  roles: {ts_obj(p['roles'], indent + 2)},")
    parts.append(f"{pad}  git: {ts_obj(p['git'], indent + 2)},")
    return "{\n" + "\n".join(parts) + f"\n{pad}}}"


HOOK = """
const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
"""


def register_single(name, label, file, mode, code, contrast, p):
    lines = [
        "import type { Register, ThemeSetArgs } from 'claude-code'",
        "",
        "import { makeColors } from './make-colors.js'",
        "",
        f"// {label}, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/{file}.json).",
        "const { theme, problems } = makeColors({",
        f"  id: '{name}',",
        f"  label: '{label}',",
        f"  only: '{mode}',",
        f"  codeTheme: {{ {mode}: '{code}' }},",
    ]
    if contrast:
        lines.append(f"  contrast: '{contrast}',")
    lines.append(f"  roles: {ts_obj(p['roles'], 2)},")
    lines.append(f"  {mode}: {mode_block(p, 2, False)},")
    lines.append("})")
    return "\n".join(lines) + "\n" + HOOK


def register_auto(name, label, light, dark):
    lines = [
        "import type { Register, ThemeSetArgs } from 'claude-code'",
        "",
        "import { makeColors } from './make-colors.js'",
        "",
        "// GitHub Light Default and GitHub Dark Default, from GitHub's VS Code theme",
        "// (primer/github-vscode-theme 6.3.5), following the system's light or dark setting.",
        "const { theme, problems } = makeColors({",
        f"  id: '{name}',",
        f"  label: '{label}',",
        "  codeTheme: { light: 'github-light-default', dark: 'github-dark-default' },",
        f"  light: {mode_block(light, 2, True)},",
        f"  dark: {mode_block(dark, 2, True)},",
        "})",
    ]
    return "\n".join(lines) + "\n" + HOOK


def write_plugin(name, description, register_src):
    folder = FAMILY_DIR / name
    if folder.exists():
        shutil.rmtree(folder)
    (folder / ".claude-plugin").mkdir(parents=True)
    (folder / "hooks").mkdir()
    for helper in ("make-colors.js", "make-colors.d.ts"):
        shutil.copyfile(HELPER / helper, folder / "hooks" / helper)
    manifest = {
        "name": name,
        "version": VERSION,
        "description": description,
        "author": {"name": "Skynettheone", "url": "https://github.com/Skynettheone"},
        "homepage": "https://github.com/Skynettheone/claude-themes",
        "repository": "https://github.com/Skynettheone/claude-themes",
        "license": "MIT",
        "keywords": ["theme", "github", "claude-code", "desktop"],
    }
    (folder / ".claude-plugin" / "plugin.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8", newline="\n")
    (folder / "hooks" / "hooks.json").write_text(json.dumps({"modules": ["./register.ts"]}) + "\n", encoding="utf-8", newline="\n")
    (folder / "hooks" / "register.ts").write_text(register_src, encoding="utf-8", newline="\n")


# This script owns the GitHub family folder: clear what it no longer makes.
FAMILY_DIR = ROOT / "themes" / "github"
FAMILY_DIR.mkdir(parents=True, exist_ok=True)
keep = set(THEMES) | {AUTO[0]}
for old in FAMILY_DIR.iterdir():
    if old.is_dir() and old.name not in keep:
        shutil.rmtree(old)

art = {}
entries = []
pal = {}
for name, (file, label, mode, code, contrast, blurb) in THEMES.items():
    p = palette(file, mode)
    pal[name] = p
    desc = f"{label} for the Claude desktop and mobile apps. {blurb}"
    write_plugin(name, desc, register_single(name, label, file, mode, code, contrast, p))
    entries.append({"name": name, "source": f"./themes/github/{name}", "description": desc, "version": VERSION, "category": "themes"})
    art[name] = {"label": label, "halves": [(mode.title(), p)]}

auto_name, auto_label, (light_name, dark_name), auto_blurb = AUTO
auto_desc = f"{auto_label} for the Claude desktop and mobile apps: {auto_blurb}"
write_plugin(auto_name, auto_desc, register_auto(auto_name, auto_label, pal[light_name], pal[dark_name]))
entries.insert(0, {"name": auto_name, "source": f"./themes/github/{auto_name}", "description": auto_desc, "version": VERSION, "category": "themes"})
art[auto_name] = {"label": auto_label, "halves": [("Light", pal[light_name]), ("Dark", pal[dark_name])]}

marketplace = {
    "name": "claude-themes",
    "owner": {"name": "Skynettheone", "url": "https://github.com/Skynettheone"},
    "metadata": {
        "description": "A library of color themes for the Claude desktop and mobile apps.",
        "version": VERSION,
    },
    "plugins": entries,
}
(ROOT / ".claude-plugin" / "marketplace.json").write_text(json.dumps(marketplace, indent=2) + "\n", encoding="utf-8", newline="\n")
(ROOT / ".theme-art.json").write_text(json.dumps({"family": "github", "themes": art}, indent=2), encoding="utf-8")
print("built", len(entries), "themes")
