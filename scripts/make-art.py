"""Writes each theme's icon (512px PNG) and README preview (SVG of the Claude desktop app in that theme).

Usage: python -I scripts/make-art.py <repo-root>   (run after a build script)
Reads <repo-root>/.theme-art.json, which scripts/build-themes.py writes: {"themes": {name: {family, label, halves}}}.
"""
import json
import math
import struct
import sys
import zlib
from pathlib import Path

ROOT = Path(sys.argv[1])
ART = json.loads((ROOT / ".theme-art.json").read_text(encoding="utf-8"))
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


# ---------- preview: the Claude desktop app, drawn in the theme's colors ----------


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def text(x, y, s, fill, size=13, weight=400, family=FONT, anchor="start"):
    return (
        f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" '
        f'fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>'
    )


def stroke_path(d, color, width=1.6):
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'


def spark(cx, cy, r, color):
    """Claude's spark: eight rays from a point."""
    rays = []
    for i in range(8):
        ang = math.pi * i / 4
        length = r if i % 2 == 0 else r * 0.72
        rays.append(f"M{cx:.1f} {cy:.1f}L{cx + math.cos(ang) * length:.1f} {cy + math.sin(ang) * length:.1f}")
    return stroke_path(" ".join(rays), color, 2.4)


def app(p, mode, oy, w=960, h=600):
    """One window of the Claude desktop app: sidebar, a conversation with tool rows and code, the prompt box."""
    a, r, g = p["anchors"], p["roles"], p["git"]
    fg, fg2, muted = a["text-primary"], a["text-secondary"], a["text-muted"]
    accent = r["accent"]
    # Chrome (sidebar) on surface-0, the chat on surface-1, menus and raised controls on surface-3.
    main = a["surface-1"]
    sidebar = a["surface-0"] if a["surface-0"] != main else mix(main, fg, 0.035)
    raised = a["surface-3"] if a["surface-3"] != main else mix(main, fg, 0.05)
    border = mix(main, fg, 0.14)
    hover = mix(sidebar, fg, 0.08)
    bubble = raised if mode == "Dark" else mix(main, fg, 0.06)
    code_bg = mix(main, sidebar, 0.5) if mode == "Dark" else mix(main, fg, 0.03)
    prompt_bg = raised if mode == "Dark" else main
    out = [f'<g transform="translate(0,{oy})">']
    out.append(f'<clipPath id="win{oy}"><rect width="{w}" height="{h}" rx="12"/></clipPath>')
    out.append(f'<g clip-path="url(#win{oy})">')
    out.append(f'<rect width="{w}" height="{h}" fill="{main}"/>')

    # ----- sidebar -----
    sw = 236
    out.append(f'<rect width="{sw}" height="{h}" fill="{sidebar}"/>')
    out.append(f'<line x1="{sw}" y1="0" x2="{sw}" y2="{h}" stroke="{border}"/>')
    for i, c in enumerate(("#ff5f57", "#febc2e", "#28c840")):
        out.append(f'<circle cx="{20 + i * 18}" cy="20" r="6" fill="{c}"/>')
    # sidebar toggle and search
    out.append(f'<rect x="{sw - 66}" y="12" width="16" height="15" rx="3" fill="none" stroke="{muted}" stroke-width="1.5"/>')
    out.append(f'<line x1="{sw - 60}" y1="12" x2="{sw - 60}" y2="27" stroke="{muted}" stroke-width="1.5"/>')
    out.append(f'<circle cx="{sw - 30}" cy="19" r="5.5" fill="none" stroke="{muted}" stroke-width="1.5"/>')
    out.append(stroke_path(f"M{sw - 26} 23l4 4", muted, 1.5))
    # new session
    out.append(f'<circle cx="28" cy="64" r="11" fill="{accent}"/>')
    out.append(stroke_path("M28 58.5v11M22.5 64h11", "#ffffff", 2))
    out.append(text(48, 69, "New session", fg, 14, 500))
    # nav
    nav = [("Chats", "chat"), ("Projects", "folder"), ("Code", "code")]
    for i, (label, kind) in enumerate(nav):
        y = 92 + i * 34
        active = label == "Code"
        if active:
            out.append(f'<rect x="10" y="{y}" width="{sw - 20}" height="30" rx="8" fill="{hover}"/>')
        ix, iy = 22, y + 8
        color = fg if active else fg2
        if kind == "chat":
            out.append(stroke_path(f"M{ix} {iy + 2}a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 3v-3h0a2 2 0 0 1-2-2z", color, 1.5))
        elif kind == "folder":
            out.append(stroke_path(f"M{ix} {iy + 1}h5l2 2h7v9h-14z", color, 1.5))
        else:
            out.append(stroke_path(f"M{ix + 5} {iy + 2}l-4 5 4 5M{ix + 11} {iy + 2}l4 5-4 5", color, 1.5))
        out.append(text(48, y + 20, label, color, 14, 500 if active else 400))
    out.append(text(20, 214, "Recents", muted, 12, 500))
    sessions = ["Sticky header for docs", "Fix flaky auth test", "Write the release notes", "Refactor billing API", "Add dark mode toggle"]
    for i, name in enumerate(sessions):
        y = 226 + i * 32
        if i == 0:
            out.append(f'<rect x="10" y="{y}" width="{sw - 20}" height="28" rx="8" fill="{hover}"/>')
        out.append(text(22, y + 19, name, fg if i == 0 else fg2, 13, 400))
    # account
    out.append(f'<line x1="0" y1="{h - 60}" x2="{sw}" y2="{h - 60}" stroke="{border}"/>')
    out.append(f'<circle cx="34" cy="{h - 30}" r="15" fill="{mix(accent, sidebar, 0.25)}"/>')
    out.append(text(34, h - 25, "AL", "#ffffff", 12, 600, anchor="middle"))
    out.append(text(58, h - 34, "Alex Lee", fg, 13, 500))
    out.append(text(58, h - 17, "Max plan", muted, 12))

    # ----- conversation -----
    mx = sw
    mw = w - sw
    out.append(text(mx + 24, 25, "Sticky header for docs", fg, 14, 500))
    out.append(stroke_path(f"M{mx + 186} 18l4 4 4-4", muted, 1.5))
    out.append(f'<rect x="{w - 92}" y="9" width="72" height="28" rx="8" fill="none" stroke="{border}"/>')
    out.append(text(w - 56, 28, "Share", fg, 13, 500, anchor="middle"))
    cw = 560
    cx = mx + (mw - cw) // 2
    # user message
    msg = "Make the docs header sticky"
    bw = 236
    out.append(f'<rect x="{cx + cw - bw}" y="58" width="{bw}" height="40" rx="14" fill="{bubble}"/>')
    out.append(text(cx + cw - bw + 16, 83, msg, fg, 14))
    # reply
    out.append(text(cx, 132, "I'll pin the header with position: sticky.", fg, 15))
    # tool rows
    out.append(f'<rect x="{cx}" y="148" width="{cw}" height="68" rx="10" fill="none" stroke="{border}"/>')
    out.append(f'<line x1="{cx}" y1="182" x2="{cx + cw}" y2="182" stroke="{border}"/>')
    for i, (verb, target) in enumerate((("Read", "src/styles/header.css"), ("Edit", "src/styles/header.css"))):
        y = 170 + i * 34
        out.append(stroke_path(f"M{cx + 14} {y - 9}l4 4-4 4", muted, 1.5))
        out.append(text(cx + 28, y, verb, fg, 13, 600))
        out.append(text(cx + 64, y, target, fg2, 13, family=MONO))
    out.append(text(cx + cw - 50, 204, "+4", g["added"], 13, 600))
    out.append(text(cx + cw - 22, 204, "−1", g["removed"], 13, 600))
    # code block
    out.append(f'<rect x="{cx}" y="230" width="{cw}" height="132" rx="10" fill="{code_bg}" stroke="{border}"/>')
    out.append(f'<line x1="{cx}" y1="262" x2="{cx + cw}" y2="262" stroke="{border}"/>')
    out.append(text(cx + 14, 251, "css", muted, 12, 500))
    out.append(f'<rect x="{cx + cw - 64}" y="241" width="9" height="11" rx="2" fill="none" stroke="{muted}" stroke-width="1.3"/>')
    out.append(f'<rect x="{cx + cw - 61}" y="238" width="9" height="11" rx="2" fill="none" stroke="{muted}" stroke-width="1.3"/>')
    out.append(text(cx + cw - 46, 251, "Copy", muted, 12, 500))
    code = [
        [(".site-header", r["danger"]), (" {", fg)],
        [("  position", r["warning"]), (": ", fg), ("sticky", accent), (";", fg)],
        [("  top", r["warning"]), (": ", fg), ("0", r["pro"]), (";", fg), ("  /* pin to the top */", muted)],
        [("  content", r["warning"]), (": ", fg), ('"docs"', r["success"]), (";", fg)],
        [("}", fg)],
    ]
    for i, line in enumerate(code):
        spans = "".join(f'<tspan fill="{c}">{esc(s)}</tspan>' for s, c in line)
        out.append(f'<text x="{cx + 16}" y="{284 + i * 17}" font-family="{MONO}" font-size="13" xml:space="preserve">{spans}</text>')
    out.append(text(cx, 392, "Done. The header stays pinned while you scroll, and the tests pass.", fg, 15))
    # spark and message actions
    out.append(spark(cx + 9, 418, 8, accent))
    # copy
    out.append(f'<rect x="{cx + 37}" y="414" width="10" height="11" rx="2" fill="none" stroke="{muted}" stroke-width="1.4"/>')
    out.append(stroke_path(f"M{cx + 40} 411h7a2 2 0 0 1 2 2v8", muted, 1.4))
    # retry
    out.append(stroke_path(f"M{cx + 76} 418a6 6 0 1 1-1.8-4.3M{cx + 75} 410v4h-4", muted, 1.4))

    # ----- prompt box -----
    pw = cw + 40
    px = cx - 20
    py = h - 132
    out.append(f'<rect x="{px}" y="{py}" width="{pw}" height="96" rx="18" fill="{prompt_bg}" stroke="{border}"/>')
    out.append(text(px + 20, py + 34, "Reply to Claude…", muted, 15))
    out.append(f'<rect x="{px + 14}" y="{py + 54}" width="30" height="30" rx="9" fill="none" stroke="{border}"/>')
    out.append(stroke_path(f"M{px + 29} {py + 62}v14M{px + 22} {py + 69}h14", fg2, 1.6))
    out.append(f'<rect x="{px + 52}" y="{py + 54}" width="30" height="30" rx="9" fill="none" stroke="{border}"/>')
    out.append(stroke_path(f"M{px + 60} {py + 64}h14M{px + 60} {py + 74}h14", fg2, 1.6))
    out.append(f'<circle cx="{px + 64}" cy="{py + 64}" r="2.6" fill="{prompt_bg}" stroke="{fg2}" stroke-width="1.6"/>')
    out.append(f'<circle cx="{px + 71}" cy="{py + 74}" r="2.6" fill="{prompt_bg}" stroke="{fg2}" stroke-width="1.6"/>')
    out.append(text(px + pw - 116, py + 74, "Opus 5.5", fg2, 13, 500))
    out.append(stroke_path(f"M{px + pw - 59} {py + 66}l4 4 4-4", fg2, 1.5))
    out.append(f'<rect x="{px + pw - 46}" y="{py + 54}" width="32" height="30" rx="9" fill="{accent}"/>')
    out.append(stroke_path(f"M{px + pw - 30} {py + 76}v-14M{px + pw - 36} {py + 68}l6-6 6 6", "#ffffff", 2))
    out.append(text(px + pw / 2, h - 14, "Claude can make mistakes. Please double-check responses.", muted, 11, anchor="middle"))
    out.append("</g>")
    out.append(f'<rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="12" fill="none" stroke="{border}"/>')
    out.append("</g>")
    return "\n".join(out)


def preview(theme, path):
    halves = theme["halves"]
    w, h, gap = 960, 600, 28
    total_h = h * len(halves) + gap * (len(halves) - 1)
    alt = f'{theme["label"]} theme in the Claude desktop app'
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{total_h}" viewBox="0 0 {w} {total_h}" role="img" aria-label="{esc(alt)}">',
        f"<title>{esc(alt)}</title>",
    ]
    for i, (mode, p) in enumerate(halves):
        parts.append(app(p, mode, i * (h + gap), w, h))
    parts.append("</svg>")
    path.write_text("\n".join(parts) + "\n", encoding="utf-8", newline="\n")


for name, theme in ART["themes"].items():
    folder = ROOT / "themes" / theme["family"] / name
    icon(theme["halves"], folder / ".claude-plugin" / "icon.png")
    preview(theme, folder / "preview.svg")
    print("wrote", f"{theme['family']}/{name}")
