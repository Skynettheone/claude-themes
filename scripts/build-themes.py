"""Builds every theme in scripts/catalog.json from its VS Code source, and the files that list them.

Usage: python -I scripts/build-themes.py <cache-dir> <make-colors-folder>

<cache-dir>           what scripts/fetch-sources.py downloaded
<make-colors-folder>  holds make-colors.js and make-colors.d.ts from Claude Code's
                      plugin-authoring skill

Writes themes/<family>/<theme>/, .claude-plugin/marketplace.json, the library section of
README.md, llms.txt, THIRD_PARTY_NOTICES.md and .theme-art.json (read by make-art.py).
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path(sys.argv[1])
HELPER = Path(sys.argv[2])
CATALOG = json.loads((ROOT / "scripts" / "catalog.json").read_text(encoding="utf-8"))
VERSION = "0.3.0"
MARKETPLACE = "Skynettheone/claude-themes"


# ---------- reading VS Code themes ----------


def strip_jsonc(text):
    """JSON with comments and trailing commas, as VS Code accepts it, to plain JSON."""
    out, i, n, in_string = [], 0, len(text), False
    while i < n:
        ch = text[i]
        if in_string:
            out.append(ch)
            if ch == "\\":
                out.append(text[i + 1])
                i += 1
            elif ch == '"':
                in_string = False
        elif ch == '"':
            in_string = True
            out.append(ch)
        elif text.startswith("//", i):
            i = text.find("\n", i)
            i = n if i == -1 else i
            continue
        elif text.startswith("/*", i):
            i = text.find("*/", i) + 2
            continue
        else:
            out.append(ch)
        i += 1
    return re.sub(r",(\s*[}\]])", r"\1", "".join(out))


def load_theme(path):
    """A theme's colors and token colors, following `include` chains."""
    data = json.loads(strip_jsonc(path.read_text(encoding="utf-8-sig")))
    colors, tokens = {}, []
    if data.get("include"):
        base_colors, base_tokens, _ = load_theme((path.parent / data["include"]).resolve())
        colors.update(base_colors)
        tokens.extend(base_tokens)
    colors.update({k: v for k, v in (data.get("colors") or {}).items() if isinstance(v, str)})
    if isinstance(data.get("tokenColors"), list):
        tokens.extend(data["tokenColors"])
    return colors, tokens, data.get("type")


def parse_hex(value):
    v = value.strip().lower()
    if not re.fullmatch(r"#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})", v):
        return None
    h = v[1:]
    if len(h) in (3, 4):
        h = "".join(ch * 2 for ch in h)
    alpha = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
    return h[:6], alpha


def mix(a, b, t):
    ca = [int(a[i : i + 2], 16) for i in (1, 3, 5)]
    cb = [int(b[i : i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(ca, cb))


def lum(h):
    """Perceived lightness (OKLab L), the order the design system's gray ramp runs in."""

    def channel(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (channel(int(h[i : i + 2], 16)) for i in (1, 3, 5))
    l_ = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m_ = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s_ = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    return 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_


class Colors:
    """A theme's UI colors, read the way VS Code shows them: a translucent color over its ground."""

    def __init__(self, raw, ground):
        self.raw = raw
        self.ground = ground

    def get(self, *keys, over=None):
        for key in keys:
            value = self.raw.get(key)
            parsed = parse_hex(value) if isinstance(value, str) else None
            if parsed and parsed[1] > 0.05:
                rgb, alpha = parsed
                return mix(over or self.ground, "#" + rgb, alpha) if alpha < 1 else "#" + rgb
        return None


def palette(theme_path, mode, entry):
    raw, tokens, _ = load_theme(theme_path)
    editor_raw = parse_hex(raw.get("editor.background", "")) if raw.get("editor.background") else None
    editor = "#" + editor_raw[0] if editor_raw else ("#1e1e1e" if mode == "dark" else "#ffffff")
    c = Colors(raw, editor)
    global_fg = next(
        (t["settings"]["foreground"] for t in tokens
         if isinstance(t, dict) and not t.get("scope") and isinstance(t.get("settings"), dict) and t["settings"].get("foreground")),
        None,
    )
    fg = c.get("editor.foreground", "foreground") or (Colors({"x": global_fg}, editor).get("x") if global_fg else None)
    fg = fg or ("#d4d4d4" if mode == "dark" else "#1f1f1f")
    side = c.get("sideBar.background") or editor
    activity = c.get("activityBar.background") or side
    widget = c.get("editorWidget.background", "dropdown.background", "menu.background", "editorHoverWidget.background") or editor
    dropdown = c.get("dropdown.background") or widget

    if mode == "light":
        page = min((editor, side), key=lum)
        card = max((editor, side), key=lum)
        surfaces = {"surface-0": page, "surface-1": card, "surface-2": card, "surface-3": card}
    else:
        # Layered the way VS Code, Orca and T3 Code draw dark themes: the chrome (sidebar,
        # title and status bars) is the darkest color, the chat and panels sit on the editor
        # color, and only menus and popovers lift to the widget color.
        chrome = min((side, activity, editor), key=lum)
        menu = max((widget, dropdown), key=lum)
        if lum(menu) <= lum(editor):
            menu = mix(editor, fg, 0.06)
        surfaces = {"surface-0": chrome, "surface-1": editor, "surface-2": editor, "surface-3": menu}

    if entry.get("text"):
        primary, muted = entry["text"]
    else:
        primary = fg
        muted = c.get("descriptionForeground", "tab.inactiveForeground", "panelTitle.inactiveForeground") or mix(fg, editor, 0.4)
        # The main text is the strongest of the two: lightest in dark mode, darkest in light mode.
        strongest = max if mode == "dark" else min
        primary, muted = strongest((primary, muted), key=lum), (muted if strongest((primary, muted), key=lum) == primary else primary)
    ansi = lambda name: c.get(f"terminal.ansi{name}")  # noqa: E731
    danger = c.get("errorForeground", "editorError.foreground") or ansi("Red") or "#f14c4c"
    success = c.get("gitDecoration.addedResourceForeground") or ansi("Green") or "#73c991"
    warning = (
        c.get(entry["warning"]) if entry.get("warning") else None
    ) or c.get("gitDecoration.modifiedResourceForeground", "editorWarning.foreground") or ansi("Yellow") or "#cca700"
    pro = ansi("Magenta") or ansi("BrightMagenta") or "#c586c0"
    accent = c.get("textLink.foreground", "focusBorder", "button.background", "activityBarBadge.background") or ansi("Blue") or "#3794ff"
    return {
        "anchors": {**surfaces, "text-primary": primary, "text-secondary": mix(primary, muted, 0.5), "text-muted": muted},
        "roles": {"accent": accent, "danger": danger, "success": success, "warning": warning, "pro": pro},
        "git": {
            "added": success,
            "removed": c.get("gitDecoration.deletedResourceForeground") or danger,
            "modified": c.get("gitDecoration.modifiedResourceForeground") or warning,
            "merged": pro,
            "closed": c.get("gitDecoration.deletedResourceForeground") or danger,
            "conflicting": c.get("gitDecoration.conflictingResourceForeground") or warning,
            "draft": c.get("gitDecoration.ignoredResourceForeground") or muted,
        },
    }


def ui_theme(source_dir, file):
    """light or dark, and whether it's high contrast, from the extension's own package.json."""
    pkg_path = source_dir / "package.json"
    if pkg_path.exists():
        pkg = json.loads(pkg_path.read_text(encoding="utf-8-sig"))
        for t in pkg.get("contributes", {}).get("themes", []):
            if t["path"].lstrip("./") == file:
                kind = t.get("uiTheme", "vs-dark")
                return ("light" if kind in ("vs", "hc-light") else "dark"), kind.startswith("hc")
    return None, False


# ---------- makeColors definitions, checked and adjusted until the desktop app paints them ----------


def roles_for(p):
    """The roles as makeColors takes them: a highlight fill step, where one was needed, on the fills it shades."""
    if not p.get("fill"):
        return p["roles"]
    return {k: ({"seed": v, "fillShade": p["fill"]} if k in ("warning", "success") else v) for k, v in p["roles"].items()}


def definition(name, label, mode, code, contrast, p):
    d = {"id": name, "label": label, "only": mode, "roles": roles_for(p), mode: {"gray": {"anchors": p["anchors"]}, "git": p["git"]}}
    if code:
        d["codeTheme"] = {mode: code}
    if contrast:
        d["contrast"] = "more"
    return d


def auto_definition(name, label, light, dark, codes):
    d = {"id": name, "label": label}
    if codes:
        d["codeTheme"] = codes
    for mode, p in (("light", light), ("dark", dark)):
        d[mode] = {"roles": roles_for(p), "gray": {"anchors": p["anchors"]}, "git": p["git"]}
    return d


def check(defs):
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "defs.json"
        path.write_text(json.dumps(defs), encoding="utf-8")
        out = subprocess.run(
            ["node", str(ROOT / "scripts" / "check-themes.mjs"), str(path), str(HELPER / "make-colors.js")],
            capture_output=True, text=True, check=True,
        )
    return json.loads(out.stdout)


# Steps of a role's scale the highlight fills can use, nearest the helper's own first.
FILL_STEPS = [400, 500, 350, 550, 300, 600, 250, 650, 700, 750, 800]


def blocked_pairs(lines):
    """(text, ground) for each line that stops the app painting, e.g. ('text-primary', 'bg-highlight')."""
    pairs = []
    for line in lines:
        m = re.search(r"under [\d.]+:1: (\S+) on (\S+)", line)
        if m:
            pairs.append((m.group(1), m.group(2)))
    return pairs


def adjust(p, mode, blocked):
    """One small step toward a theme the app paints, keeping the theme's own text and backgrounds
    wherever another fix exists. Returns what it changed."""
    a = p["anchors"]
    toward = "#ffffff" if mode == "dark" else "#000000"
    pairs = blocked_pairs(blocked)
    on_highlight = any(ground.startswith(("bg-highlight", "bg-editor-")) for _, ground in pairs)
    if on_highlight and not p.get("fill_done"):
        # Search and comment highlights are mixed from the warning and success fills: a deeper
        # fill step keeps the theme's text and backgrounds untouched.
        tried = p.setdefault("fills_tried", 0)
        if tried < len(FILL_STEPS):
            p["fill"] = FILL_STEPS[tried]
            p["fills_tried"] = tried + 1
            return f"highlight fill step {p['fill']}"
        p["fill"], p["fill_done"] = None, True
    subjects = {subject for subject, _ in pairs}
    role_on_menu = any(g == "surface-3" and s not in ("text-primary", "text-secondary", "text-muted") for s, g in pairs)
    if role_on_menu and a["surface-3"] != a["surface-1"]:
        # Colored text on menus: a lighter widget color than the chat leaves it too faint, so the
        # menu moves halfway back toward the chat color.
        a["surface-3"] = mix(a["surface-3"], a["surface-1"], 0.5)
        return "menu color settled toward the chat"
    if "text-muted" in subjects:
        a["text-muted"] = mix(a["text-muted"], a["text-primary"], 0.2)
        a["text-secondary"] = mix(a["text-primary"], a["text-muted"], 0.5)
        return "muted text brightened"
    if "text-secondary" in subjects:
        a["text-secondary"] = mix(a["text-secondary"], a["text-primary"], 0.3)
        return "secondary text brightened"
    a["text-primary"] = mix(a["text-primary"], toward, 0.1)
    a["text-secondary"] = mix(a["text-primary"], a["text-muted"], 0.5)
    return "main text brightened"


# ---------- writing ----------

HOOK = """
const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
"""


def ts_value(v, indent):
    pad = " " * indent
    if isinstance(v, dict):
        lines = ["{"]
        for k, val in v.items():
            key = f"'{k}'" if re.search(r"[^A-Za-z0-9_]", k) else k
            lines.append(f"{pad}  {key}: {ts_value(val, indent + 2)},")
        lines.append(f"{pad}}}")
        return "\n".join(lines)
    return "'" + str(v).replace("\\", "\\\\").replace("'", "\\'") + "'"


def register_source(defn, comment):
    return (
        "import type { Register, ThemeSetArgs } from 'claude-code'\n\n"
        "import { makeColors } from './make-colors.js'\n\n"
        f"// {comment}\n"
        f"const {{ theme }} = makeColors({ts_value(defn, 0)})\n" + HOOK
    )


def write_plugin(family, name, description, keywords, source):
    folder = ROOT / "themes" / family / name
    # Rewrite what the build makes; keep the icon and preview make-art.py drew.
    shutil.rmtree(folder / "hooks", ignore_errors=True)
    (folder / ".claude-plugin").mkdir(parents=True, exist_ok=True)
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
        "keywords": keywords,
    }
    (folder / ".claude-plugin" / "plugin.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    (folder / "hooks" / "hooks.json").write_text(json.dumps({"modules": ["./register.ts"]}) + "\n", encoding="utf-8", newline="\n")
    (folder / "hooks" / "register.ts").write_text(source, encoding="utf-8", newline="\n")


def mode_text(t):
    if t["auto"]:
        return "Light and dark, follows your system"
    words = [t["mode"].title()]
    if t["contrast"]:
        words.append("high contrast")
    if "colorblind" in t["plugin"]:
        words.append("colorblind-friendly")
    return ", ".join(words)


def replace_between(text, start, end, body):
    i, j = text.index(start) + len(start), text.index(end)
    return text[:i] + "\n" + body.rstrip() + "\n" + text[j:]


def anchor(name):
    """The heading link GitHub makes: lowercase, punctuation dropped (letters like é kept), spaces to hyphens."""
    return re.sub(r"[^\w -]", "", name.lower()).replace(" ", "-")


# ---------- build ----------

built = []  # one dict per theme, in catalog order
defs, pals, meta = {}, {}, {}
for family in CATALOG["families"]:
    sources = family["source"] if isinstance(family["source"], list) else [family["source"]]
    for entry in family["themes"]:
        source_id = entry.get("source", sources[0]["id"])
        source_dir = CACHE / source_id
        mode, is_hc = ui_theme(source_dir, entry["file"])
        mode = entry.get("mode", mode) or "dark"
        contrast = bool(entry.get("contrast", is_hc))
        p = palette(source_dir / entry["file"], mode, entry)
        name = entry["plugin"]
        pals[name] = p
        defs[name] = definition(name, entry["label"], mode, entry.get("code"), contrast, p)
        meta[name] = {"family": family["id"], "label": entry["label"], "mode": mode, "contrast": contrast,
                      "note": entry["note"], "plugin": name, "auto": False, "source": source_id, "file": entry["file"]}

# Adjust only what the desktop app would refuse to paint, and say what changed.
changes = {}
for _ in range(40):
    report = check(defs)
    pending = {n: r for n, r in report.items() if r.get("blocked") or r.get("error")}
    if not pending:
        break
    for n, r in pending.items():
        if r.get("error"):
            raise SystemExit(f"{n}: makeColors refused it: {r['error']}")
        step = adjust(pals[n], meta[n]["mode"], r["blocked"])
        changes.setdefault(n, []).append(step)
        defs[n] = definition(n, meta[n]["label"], meta[n]["mode"], defs[n].get("codeTheme", {}).get(meta[n]["mode"]),
                             meta[n]["contrast"], pals[n])
else:
    for n, r in sorted(pending.items()):
        print(f"{n}: {pals[n]['anchors']} after {changes.get(n)}")
        for line in r["blocked"][:4]:
            print("   ", line)
    dump = Path(tempfile.gettempdir()) / "claude-themes-blocked.json"
    dump.write_text(json.dumps({n: defs[n] for n in pending}), encoding="utf-8")
    raise SystemExit(f"still not painted: {sorted(pending)} (definitions in {dump})")

# Families that pair a light and a dark theme into one that follows the system.
for family in CATALOG["families"]:
    auto = family.get("auto")
    if not auto:
        continue
    light, dark = pals[auto["light"]], pals[auto["dark"]]
    codes = {k: v for k, v in (("light", defs[auto["light"]].get("codeTheme", {}).get("light")),
                               ("dark", defs[auto["dark"]].get("codeTheme", {}).get("dark"))) if v}
    defs[auto["plugin"]] = auto_definition(auto["plugin"], auto["label"], light, dark, codes)
    meta[auto["plugin"]] = {"family": family["id"], "label": auto["label"], "mode": "auto", "contrast": False,
                            "note": auto["note"], "plugin": auto["plugin"], "auto": True,
                            "pair": (auto["light"], auto["dark"])}
final = check({k: v for k, v in defs.items() if meta[k]["auto"]})
for n, r in final.items():
    if r.get("blocked") or r.get("error"):
        raise SystemExit(f"{n}: not painted: {r}")

# Clear theme folders the catalog no longer makes.
keep = {(m["family"], n) for n, m in meta.items()}
for family_dir in (ROOT / "themes").iterdir():
    if not family_dir.is_dir():
        continue
    for theme_dir in family_dir.iterdir():
        if (family_dir.name, theme_dir.name) not in keep:
            shutil.rmtree(theme_dir)
    if not any(family_dir.iterdir()):
        family_dir.rmdir()

families = {f["id"]: f for f in CATALOG["families"]}
ordered = []
for family in CATALOG["families"]:
    names = [t["plugin"] for t in family["themes"]]
    if family.get("auto"):
        names.insert(0, family["auto"]["plugin"])
    ordered.extend(names)

entries, art = [], {}
for n in ordered:
    m = meta[n]
    fam = families[m["family"]]
    description = f"{m['label']} for the Claude desktop and mobile apps. {m['note']}"
    if m["auto"]:
        comment = f"{m['label']}: {m['pair'][0]} and {m['pair'][1]} together, following the system's light or dark setting."
        keywords = ["theme", fam["id"], "claude-code", "desktop", "light", "dark"]
    else:
        comment = f"{m['label']}, from the {fam['name']} VS Code theme ({m['source']}, {m['file']})."
        keywords = ["theme", fam["id"], "claude-code", "desktop", m["mode"]]
    write_plugin(m["family"], n, description, keywords, register_source(defs[n], comment))
    entries.append({"name": n, "source": f"./themes/{m['family']}/{n}", "description": description,
                    "version": VERSION, "category": "themes", "keywords": keywords})
    halves = [("Light", pals[m["pair"][0]]), ("Dark", pals[m["pair"][1]])] if m["auto"] else [(m["mode"].title(), pals[n])]
    art[n] = {"family": m["family"], "label": m["label"], "halves": halves}

(ROOT / ".claude-plugin" / "marketplace.json").write_text(json.dumps({
    "name": "claude-themes",
    "owner": {"name": "Skynettheone", "url": "https://github.com/Skynettheone"},
    "metadata": {"description": "A library of color themes for the Claude desktop and mobile apps.", "version": VERSION},
    "plugins": entries,
}, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
(ROOT / ".theme-art.json").write_text(json.dumps({"themes": art}, ensure_ascii=False), encoding="utf-8")

# ---------- README library, llms.txt, notices ----------

total = len(ordered)
dark_count = sum(1 for n in ordered if meta[n]["mode"] == "dark")
light_count = sum(1 for n in ordered if meta[n]["mode"] == "light")

index = ["| Family | Themes | Dark | Light | Follows system |", "| --- | :---: | :---: | :---: | :---: |"]
sections = []
for family in CATALOG["families"]:
    names = [n for n in ordered if meta[n]["family"] == family["id"]]
    d = sum(1 for n in names if meta[n]["mode"] == "dark")
    li = sum(1 for n in names if meta[n]["mode"] == "light")
    auto = sum(1 for n in names if meta[n]["mode"] == "auto")
    index.append(f"| [{family['name']}](#{anchor(family['name'])}) | {len(names)} | {d} | {li} | {auto or ''} |")
    rows = ["| Theme | Plugin | Mode |", "| --- | --- | --- |"]
    rows += [f"| {meta[n]['label']} | `{n}` | {mode_text(meta[n])} |" for n in names]
    blocks = []
    for n in names:
        m = meta[n]
        blocks.append(
            f"<details>\n<summary><b>{m['label']}</b> · <code>{n}</code> · {mode_text(m).lower()}</summary>\n\n<br>\n\n"
            f"{m['note']}\n\n<p align=\"center\">\n  <img src=\"themes/{m['family']}/{n}/preview.svg\" "
            f"alt=\"{m['label']} theme for Claude\" width=\"880\">\n</p>\n\n"
            f"```bash\nclaude plugin install {n} --marketplace {MARKETPLACE}\n```\n\n</details>"
        )
    sections.append(f"### {family['name']}\n\n{family['blurb']}\n\n" + "\n".join(rows) + "\n\n" + "\n\n".join(blocks))

library = (
    "Themes are grouped into families. Open a family's theme to see it in the app and copy its install command.\n\n"
    + "\n".join(index) + "\n\n" + "\n\n".join(sections)
)
contents = "\n".join(f"  - [{f['name']}](#{anchor(f['name'])})" for f in CATALOG["families"])

readme_path = ROOT / "README.md"
readme = readme_path.read_text(encoding="utf-8")
readme = replace_between(readme, "<!-- library:start -->", "<!-- library:end -->", library)
readme = replace_between(readme, "<!-- families:start -->", "<!-- families:end -->", contents)
readme = re.sub(r"themes-\d+-238636\" alt=\"\d+ themes\"", f"themes-{total}-238636\" alt=\"{total} themes\"", readme)
readme = re.sub(r"version-[\d.]+-blue\" alt=\"Version [\d.]+\"", f"version-{VERSION}-blue\" alt=\"Version {VERSION}\"", readme)
readme = re.sub(r"<!-- count -->\d+<!-- /count -->", f"<!-- count -->{total}<!-- /count -->", readme)
readme_path.write_text(readme, encoding="utf-8", newline="\n")

llms = [
    "# Claude Themes",
    "",
    f"> An open-source library of {total} color themes for the Claude desktop and mobile apps, in {len(CATALOG['families'])} families. "
    "Each theme is a Claude Code plugin that recolors the whole app (page, chat, menus, text, accent and status colors, "
    "git badges and code syntax highlighting). Free under the MIT license.",
    "",
    f"Install any theme from the marketplace `{MARKETPLACE}`:",
    "",
    f"- Claude desktop app: click + next to the prompt box, then Plugins, Add marketplace `{MARKETPLACE}`, then Add plugin.",
    f"- Shell: `claude plugin install <theme> --marketplace {MARKETPLACE}`",
    f"- Claude Code prompt: `/plugin install <theme> --marketplace {MARKETPLACE}`",
    "- Remove: `claude plugin uninstall <theme>`",
    "",
    "Use one theme at a time. Themes show in the Claude desktop and mobile apps, not in the terminal or editor extensions. "
    "A theme applies when a session starts.",
    "",
    "## Themes",
]
for family in CATALOG["families"]:
    llms += ["", f"### {family['name']}", "", family["blurb"], ""]
    llms += [f"- `{n}`: {meta[n]['label']} ({mode_text(meta[n]).lower()}). {meta[n]['note']}"
             for n in ordered if meta[n]["family"] == family["id"]]
llms += ["", "## Docs", "", "- [README](README.md): browse the library, install, switch or remove a theme, FAQ.",
         "- [CONTRIBUTING](CONTRIBUTING.md): add a theme or a family.", "- [CHANGELOG](CHANGELOG.md)",
         "- [Marketplace file](.claude-plugin/marketplace.json): every theme with its source folder.", ""]
(ROOT / "llms.txt").write_text("\n".join(llms), encoding="utf-8", newline="\n")

notices = ["# Third-party notices", "",
           "The color values of each theme family come from that family's open-source VS Code theme, "
           "used under its license.", ""]
for family in CATALOG["families"]:
    notices += [f"- **{family['name']}** (`themes/{family['id']}/`): {family['repo']}, {family['license']} License"]
notices += ["", "Each project is copyright its respective authors. Theme and product names are trademarks of their "
            "owners; this project is not affiliated with or endorsed by them.", "",
            "## make-colors.js", "",
            "`themes/*/*/hooks/make-colors.js` and `make-colors.d.ts` are the color helper shipped with Claude Code's "
            "plugin-authoring skill, copied unchanged as that skill directs.", ""]
(ROOT / "THIRD_PARTY_NOTICES.md").write_text("\n".join(notices), encoding="utf-8", newline="\n")

print(f"built {total} themes in {len(CATALOG['families'])} families ({dark_count} dark, {light_count} light)")
for n, steps in changes.items():
    kept = [s for s in steps if not s.startswith("highlight fill")]
    fill = pals[n].get("fill")
    summary = ([f"highlight fill step {fill}"] if fill else []) + [f"{kept.count(s)}x {s}" for s in dict.fromkeys(kept)]
    print(f"  adjusted {n}: {', '.join(summary)}")
