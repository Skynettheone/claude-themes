"""Writes each theme's icon (512px PNG) and README preview (SVG of the Claude app in that theme).

Usage: python -I scripts/make-art.py <repo-root>   (run after a build script)
Reads <repo-root>/.theme-art.json, which a build script writes: {"family": ..., "themes": {...}}.
"""
import json
import struct
import sys
import zlib
from pathlib import Path

ROOT = Path(sys.argv[1])
ART = json.loads((ROOT / ".theme-art.json").read_text(encoding="utf-8"))
FAMILY = ART["family"]
FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif"
MONO = "ui-monospace,SFMono-Regular,Consolas,Menlo,monospace"


def rgb(h):
    return tuple(int(h[i : i + 2], 16) for i in (1, 3, 5))


def mix(a, b, t):
    ca, cb = rgb(a), rgb(b)
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(ca, cb))


# ---------- icon: a 512px PNG, written with no dependencies ----------


def png(path, size, paint):
    rows = bytearray()
    for y in range(size):
        rows.append(0)
        for x in range(size):
            rows.extend(paint(x, y))

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(bytes(rows), 9))
        + chunk(b"IEND", b"")
    )


def icon(halves, path):
    size, pad, radius = 512, 72, 34

    def paint(x, y):
        _, p = halves[0] if len(halves) == 1 or x + y < size else halves[1]
        a, r = p["anchors"], p["roles"]
        page, card = a["surface-0"], a["surface-1"]
        if page == card:
            card = mix(page, a["text-primary"], 0.06)
        roles = [r["accent"], r["success"], r["warning"], r["danger"], r["pro"]]
        if not (pad <= x < size - pad and pad <= y < size - pad):
            return rgb(page)
        cx, cy = min(x - pad, size - pad - 1 - x), min(y - pad, size - pad - 1 - y)
        if cx < radius and cy < radius and (radius - cx) ** 2 + (radius - cy) ** 2 > radius**2:
            return rgb(page)
        ix, iy, w = x - pad, y - pad, size - 2 * pad
        if 56 <= iy < 84 and 48 <= ix < w - 120:
            return rgb(a["text-primary"])
        if 108 <= iy < 128 and 48 <= ix < w - 48:
            return rgb(a["text-muted"])
        if 168 <= iy < w - 48 and 48 <= ix < w - 48:
            return rgb(roles[min((ix - 48) * 5 // (w - 96), 4)])
        return rgb(card)

    png(path, size, paint)


# ---------- preview: the Claude app, drawn in the theme's colors ----------


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def text(x, y, s, fill, size=13, weight=400, family=FONT, anchor="start"):
    return (
        f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" '
        f'fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>'
    )


def app(p, label, mode, oy, w=760, h=440):
    """One window of the app: sidebar of sessions, a conversation with code and a diff, the prompt box."""
    a, r, g = p["anchors"], p["roles"], p["git"]
    page, card, menu = a["surface-0"], a["surface-1"], a["surface-3"]
    fg, fg2, muted = a["text-primary"], a["text-secondary"], a["text-muted"]
    border = mix(page, fg, 0.16)
    if card == page:
        card = mix(page, fg, 0.05)
    sidebar = mix(page, fg, 0.03) if mode == "Dark" else card
    code_bg = mix(page, fg, 0.06) if mode == "Dark" else mix(page, fg, 0.03)
    active_row = menu if menu != page else card
    out = [f'<g transform="translate(0,{oy})">']
    out.append(f'<rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="12" fill="{page}" stroke="{border}"/>')
    # title bar
    out.append(f'<path d="M12 0.5h{w - 24}a11.5 11.5 0 0 1 11.5 11.5v24H0.5V12A11.5 11.5 0 0 1 12 0.5z" fill="{sidebar}"/>')
    out.append(f'<line x1="0" y1="36" x2="{w}" y2="36" stroke="{border}"/>')
    for i, c in enumerate(("#ff5f57", "#febc2e", "#28c840")):
        out.append(f'<circle cx="{20 + i * 18}" cy="18" r="5.5" fill="{c}"/>')
    out.append(text(w / 2, 23, f"Claude · {label}", muted, 12, 500, anchor="middle"))
    # sidebar
    sw = 196
    out.append(f'<path d="M0.5 36.5H{sw}V{h - 0.5}H12A11.5 11.5 0 0 1 0.5 {h - 12}z" fill="{sidebar}"/>')
    out.append(f'<line x1="{sw}" y1="36" x2="{sw}" y2="{h}" stroke="{border}"/>')
    out.append(f'<rect x="12" y="50" width="{sw - 24}" height="30" rx="7" fill="{r["accent"]}"/>')
    out.append(text(sw / 2, 70, "+ New session", "#ffffff", 12, 600, anchor="middle"))
    out.append(text(16, 104, "TODAY", muted, 10, 600))
    sessions = [("Sticky header for docs", True), ("Fix flaky auth test", False), ("Write the release notes", False), ("Refactor billing API", False)]
    for i, (name, active) in enumerate(sessions):
        y = 114 + i * 34
        if active:
            out.append(f'<rect x="8" y="{y}" width="{sw - 16}" height="28" rx="6" fill="{active_row}"/>')
            out.append(f'<rect x="8" y="{y + 6}" width="3" height="16" rx="1.5" fill="{r["accent"]}"/>')
        out.append(text(20, y + 18, name, fg if active else fg2, 12, 500 if active else 400))
    out.append(text(16, h - 22, "Code · my-docs-site", muted, 11))
    # conversation
    cx, cw = sw + 28, w - sw - 56
    out.append(f'<rect x="{cx + cw - 250}" y="56" width="250" height="40" rx="12" fill="{card}" stroke="{border}"/>')
    out.append(text(cx + cw - 236, 81, "Make the docs header sticky", fg, 13))
    out.append(text(cx, 124, "Done. The header now stays pinned while you scroll:", fg, 13))
    # code block, colored the way the app colors code from the theme's roles
    out.append(f'<rect x="{cx}" y="138" width="{cw}" height="104" rx="8" fill="{code_bg}" stroke="{border}"/>')
    out.append(text(cx + 12, 156, "header.css", muted, 11, 500))
    code = [
        [(".site-header", r["danger"]), (" {", fg)],
        [("  position", r["warning"]), (": ", fg), ("sticky", r["accent"]), (";", fg)],
        [("  top", r["warning"]), (": ", fg), ("0", r["pro"]), (";", fg), ("  /* pin to the top */", muted)],
        [("  content", r["warning"]), (": ", fg), ('"docs"', r["success"]), (";", fg), (" }", fg)],
    ]
    for i, line in enumerate(code):
        spans = "".join(f'<tspan fill="{c}">{esc(s)}</tspan>' for s, c in line)
        out.append(f'<text x="{cx + 12}" y="{178 + i * 17}" font-family="{MONO}" font-size="12" xml:space="preserve">{spans}</text>')
    # tool row with a diff
    out.append(f'<rect x="{cx}" y="254" width="{cw}" height="34" rx="8" fill="{card}" stroke="{border}"/>')
    out.append(text(cx + 12, 275, "Edit  src/styles/header.css", fg2, 12, 500))
    out.append(text(cx + cw - 64, 275, "+4", g["added"], 12, 600))
    out.append(text(cx + cw - 34, 275, "−1", g["removed"], 12, 600))
    out.append(text(cx, 312, "Tests pass. Want me to open a pull request?", fg2, 13))
    # status chips
    x = cx
    for chip, color in (("merged", g["merged"]), ("2 modified", g["modified"]), ("checks passed", r["success"])):
        wid = 14 + len(chip) * 6.6
        out.append(f'<rect x="{x}" y="324" width="{wid:.0f}" height="20" rx="10" fill="none" stroke="{color}"/>')
        out.append(text(round(x + wid / 2), 338, chip, color, 11, 500, anchor="middle"))
        x += round(wid) + 8
    # prompt box
    out.append(f'<rect x="{cx}" y="{h - 72}" width="{cw}" height="52" rx="12" fill="{card}" stroke="{border}"/>')
    out.append(text(cx + 14, h - 41, "Reply to Claude…", muted, 13))
    out.append(f'<circle cx="{cx + cw - 26}" cy="{h - 46}" r="14" fill="{r["accent"]}"/>')
    out.append(
        f'<path d="M{cx + cw - 26} {h - 40}v-12M{cx + cw - 31} {h - 47}l5-5 5 5" stroke="#ffffff" '
        'stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    )
    out.append("</g>")
    return "\n".join(out)


def preview(theme, path):
    halves = theme["halves"]
    w, h, gap = 760, 440, 24
    total_h = h * len(halves) + gap * (len(halves) - 1)
    alt = f'{theme["label"]} theme for Claude: the desktop app with a session list, a conversation, a code block and the prompt box'
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{total_h}" viewBox="0 0 {w} {total_h}" role="img" aria-label="{esc(alt)}">',
        f"<title>{esc(alt)}</title>",
    ]
    for i, (mode, p) in enumerate(halves):
        label = theme["label"] if len(halves) == 1 else f'{theme["label"]} ({mode.lower()})'
        parts.append(app(p, label, mode, i * (h + gap), w, h))
    parts.append("</svg>")
    path.write_text("\n".join(parts) + "\n", encoding="utf-8", newline="\n")


for name, theme in ART["themes"].items():
    folder = ROOT / "themes" / FAMILY / name
    icon(theme["halves"], folder / ".claude-plugin" / "icon.png")
    preview(theme, folder / "preview.svg")
    print("wrote", f"{FAMILY}/{name}")
