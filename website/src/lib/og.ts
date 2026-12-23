// Open Graph images: 1200×630 cards drawn as SVG and rendered with sharp. Text is set in Arial,
// which Linux build machines draw with the metric-compatible Liberation Sans, so the widths
// below wrap each line the same way on every machine.
import sharp, { type OverlayOptions } from "sharp";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { groupOf, root } from "@/lib/catalog";
import { contrast, mix } from "@/lib/color";
import { previewPath, type Theme } from "@/lib/model";

export const ogWidth = 1200;
export const ogHeight = 630;

const sans = "Arial, Liberation Sans, Helvetica, sans-serif";
const serif = "Lora, Georgia, Times New Roman, serif";
export const brand = {
  background: "#24221f",
  foreground: "#f1ebe2",
  accent: "#eba282",
};
// Build machines have no emoji font, so pictographs would show as empty boxes.
const escape = (text: string) =>
  text
    .replace(/\s*[\p{Extended_Pictographic}\u{FE0F}]/gu, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Advance widths of Arial's printable ASCII, from space to "~", in thousandths of an em.
const digits = Array(10).fill(556);
const regular = [
  278,
  278,
  355,
  556,
  556,
  889,
  667,
  191,
  333,
  333,
  389,
  584,
  278,
  333,
  278,
  278,
  ...digits,
  278,
  278,
  584,
  584,
  584,
  556,
  1015,
  667,
  667,
  722,
  722,
  667,
  611,
  778,
  722,
  278,
  500,
  667,
  556,
  833,
  722,
  778,
  667,
  778,
  722,
  667,
  611,
  722,
  667,
  944,
  667,
  667,
  611,
  278,
  278,
  278,
  469,
  556,
  333,
  556,
  556,
  500,
  556,
  556,
  278,
  556,
  556,
  222,
  222,
  500,
  222,
  833,
  556,
  556,
  556,
  556,
  333,
  500,
  278,
  556,
  500,
  722,
  500,
  500,
  500,
  334,
  260,
  334,
  584,
];
const bold = [
  278,
  333,
  474,
  556,
  556,
  889,
  722,
  238,
  333,
  333,
  389,
  584,
  278,
  333,
  278,
  278,
  ...digits,
  333,
  333,
  584,
  584,
  584,
  611,
  975,
  722,
  722,
  722,
  722,
  667,
  611,
  778,
  722,
  278,
  556,
  722,
  611,
  833,
  722,
  778,
  667,
  778,
  722,
  667,
  611,
  722,
  667,
  944,
  667,
  667,
  611,
  333,
  278,
  333,
  584,
  556,
  333,
  556,
  611,
  556,
  611,
  556,
  333,
  611,
  611,
  278,
  278,
  556,
  278,
  889,
  611,
  611,
  611,
  611,
  389,
  556,
  333,
  611,
  556,
  778,
  556,
  556,
  500,
  389,
  280,
  389,
  584,
];
const wide: Record<string, number> = { "…": 1000, "—": 1000, "·": 278 };

/** The width of `text` in pixels at `size`. Letters outside ASCII count as a lowercase "e". */
function measure(text: string, size: number, isBold = false) {
  const table = isBold ? bold : regular;
  let units = 0;
  for (const c of text) {
    const code = c.charCodeAt(0);
    units += wide[c] ?? (code >= 32 && code <= 126 ? table[code - 32] : 556);
  }
  return (units / 1000) * size;
}

/** Breaks text into lines no wider than `width`, keeping a small margin for rounding. */
function wrap(text: string, size: number, width: number, isBold = false) {
  const room = width * 0.97;
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && measure(last + " " + word, size, isBold) <= room)
      lines[lines.length - 1] = last + " " + word;
    else lines.push(word);
  }
  return {
    lines,
    fits: lines.every((line) => measure(line, size, isBold) <= room),
  };
}

/** Cuts `lines` to `count`, ending the last one with an ellipsis that fits. */
function clip(lines: string[], count: number, size: number, width: number) {
  if (lines.length <= count) return lines;
  const kept = lines.slice(0, count);
  let last = kept[count - 1].split(" ");
  while (last.length > 1 && measure(last.join(" ") + "…", size) > width * 0.97)
    last = last.slice(0, -1);
  kept[count - 1] = last.join(" ").replace(/[,;:]$/, "") + "…";
  return kept;
}

/** The title's size and lines: two lines in the largest size that fits, then three. */
function fitTitle(text: string, width: number) {
  for (const [sizes, maxLines] of [
    [[68, 60, 54, 48, 44], 2],
    [[54, 48, 42, 36], 3],
  ] as const)
    for (const size of sizes) {
      const { lines, fits } = wrap(text, size, width, true);
      if (fits && lines.length <= maxLines) return { size, lines };
    }
  return {
    size: 32,
    lines: clip(wrap(text, 32, width, true).lines, 3, 32, width),
  };
}

interface Card {
  background: string;
  foreground: string;
  accent: string;
  eyebrow: string;
  title: string;
  /** One or two short lines. */
  subtitle: string[];
  /** Palette colors, drawn as a row of swatches. */
  colors?: string[];
  /** Themes, drawn as a row of background-and-accent tiles under the subtitle. */
  row?: Theme[];
  /** Themes, drawn as a mosaic on the right. */
  tiles?: Theme[];
  /** A preview SVG from the repository, shown on the right. */
  preview?: string;
  /** Any other picture to show on the right, already loaded. */
  picture?: Buffer;
}

const tile = (
  theme: Theme,
  x: number,
  y: number,
  size: number,
  stroke: string,
) => {
  const [background, , accent] = theme.colors;
  const id = `t${x}-${y}`;
  const shape = `x="${x}" y="${y}" width="${size}" height="${size}" rx="${size / 5}"`;
  // The background and accent split corner to corner, clipped to the rounded tile.
  return (
    `<clipPath id="${id}"><rect ${shape}/></clipPath>` +
    `<rect ${shape} fill="${background}"/>` +
    `<path d="M${x + size} ${y}V${y + size}H${x}Z" fill="${accent}" clip-path="url(#${id})"/>` +
    `<rect ${shape} fill="none" stroke="${stroke}" stroke-width="2"/>`
  );
};

export async function renderCard(card: Card) {
  const { background } = card;
  // Some palettes use soft foregrounds; the card lifts its text until it reads clearly.
  const ink =
    contrast(background, "#ffffff") > contrast(background, "#000000")
      ? "#ffffff"
      : "#000000";
  const foreground =
    [0, 0.2, 0.4, 0.6, 0.8]
      .map((amount) => mix(card.foreground, ink, amount))
      .find((color) => contrast(color, background) >= 7) ?? ink;
  // The accent labels the card only where it stays readable on the background.
  const accent =
    contrast(card.accent, background) >= 3
      ? card.accent
      : mix(foreground, background, 0.25);
  const muted = mix(foreground, background, 0.3);
  const line = mix(foreground, background, 0.82);
  const left = 72;
  const side =
    card.preview || card.picture || card.tiles ? 456 : ogWidth - left * 2;
  const title = fitTitle(card.title, side);
  // Every card keeps a 72px margin on the top, bottom and left: the eyebrow's capitals start
  // 72px from the top, and the address ends 72px from the bottom.
  const titleTop = 128 + title.size * 0.82;
  const subtitleTop =
    titleTop + (title.lines.length - 1) * title.size * 1.1 + 52;
  // Text stops above the wordmark: by y 505 alone, or by y 436 when a swatch row follows.
  const hasRow = Boolean(card.colors?.length || card.row?.length);
  const room = Math.max(
    1,
    Math.min(3, Math.floor(((hasRow ? 392 : 461) - subtitleTop) / 34) + 1),
  );
  // Several subtitle entries get one line each; a single entry wraps.
  const subtitle = clip(
    card.subtitle.length > 1
      ? card.subtitle.map(
          (text) => clip(wrap(text, 26, side).lines, 1, 26, side)[0],
        )
      : wrap(card.subtitle[0], 26, side).lines,
    room,
    26,
    side,
  );
  const swatchTop = subtitleTop + (subtitle.length - 1) * 34 + 40;
  const parts = [
    `<rect width="${ogWidth}" height="${ogHeight}" fill="${background}"/>`,
    `<text x="${left}" y="88" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="2.5" fill="${accent}">${escape(card.eyebrow.toUpperCase())}</text>`,
    ...title.lines.map(
      (text, i) =>
        `<text x="${left}" y="${titleTop + i * title.size * 1.1}" font-family="${sans}" font-size="${title.size}" font-weight="700" fill="${foreground}">${escape(text)}</text>`,
    ),
    ...subtitle.map(
      (text, i) =>
        `<text x="${left}" y="${subtitleTop + i * 34}" font-family="${sans}" font-size="26" fill="${muted}">${escape(text)}</text>`,
    ),
    ...(card.colors ?? []).map(
      (color, i) =>
        `<rect x="${left + i * 54}" y="${swatchTop}" width="44" height="44" rx="10" fill="${color}" stroke="${line}" stroke-width="2"/>`,
    ),
    ...(card.row ?? [])
      .slice(0, 8)
      .map((theme, i) => tile(theme, left + i * 54, swatchTop, 44, line)),
    `<text x="${left}" y="522" font-family="${serif}" font-size="32" font-weight="600" fill="${foreground}">Claude <tspan font-style="italic">Themes</tspan></text>`,
    `<text x="${left}" y="554" font-family="${sans}" font-size="19" fill="${muted}">claude-themes.skynettheone.me</text>`,
  ];
  const frame = { x: 576, y: 135, width: 576, height: 360 };
  if (card.preview || card.picture)
    parts.push(
      `<rect x="${frame.x - 3}" y="${frame.y - 3}" width="${frame.width + 6}" height="${frame.height + 6}" rx="17" fill="${line}"/>`,
    );
  else if (card.tiles) {
    // A mosaic of up to 24 themes, six across.
    card.tiles.slice(0, 24).forEach((theme, i) => {
      parts.push(
        tile(theme, 600 + (i % 6) * 90, 142 + Math.floor(i / 6) * 90, 76, line),
      );
    });
  }
  const layers: OverlayOptions[] = [];
  if (card.preview || card.picture) {
    // Previews are 960 wide at 72 dpi; drawing them at the frame's width is faster and
    // sharper than drawing them full size and scaling down.
    const source = card.picture
      ? sharp(card.picture)
      : sharp(join(root, "." + card.preview), {
          // Theme previews are 960 wide; theme-examples scenes are 1600 wide.
          density:
            (72 * frame.width) /
            (card.preview!.includes("/theme-examples/") ? 1600 : 960),
        });
    const image = await source
      .resize(frame.width, frame.height, {
        fit: "contain",
        background,
      })
      .composite([
        {
          input: Buffer.from(
            `<svg width="${frame.width}" height="${frame.height}"><rect width="100%" height="100%" rx="14" fill="#fff"/></svg>`,
          ),
          blend: "dest-in",
        },
      ])
      .png()
      .toBuffer();
    layers.push({ input: image, left: frame.x, top: frame.y });
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${ogWidth}" height="${ogHeight}">${parts.join("")}</svg>`;
  const png = await sharp(Buffer.from(svg)).composite(layers).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}

/** A theme's own colors, or the site's for themes that follow the system appearance. */
export function cardColors(theme: Theme) {
  if (theme.mode === "System") return brand;
  const [background, foreground, accent] = theme.colors;
  return { background, foreground, accent };
}

const appearance = { Dark: "Dark", Light: "Light", System: "Light and dark" };

export const themeCard = (theme: Theme) =>
  renderCard({
    ...cardColors(theme),
    eyebrow: "Claude Code theme",
    title: theme.name,
    subtitle: [
      theme.family === "community" ? groupOf(theme).name : theme.familyName,
      appearance[theme.mode] +
        "  ·  " +
        (theme.terminal ? "Desktop app and terminal" : "Desktop app"),
    ],
    colors: theme.colors,
    preview: previewPath(theme),
  });

/** Up to four names, shortened within the family ("Catppuccin Latte" -> "Latte"), that fit. */
function sampleNames(family: { name: string; themes: Theme[] }) {
  const names = family.themes.map((t) =>
    t.name.startsWith(family.name + " ")
      ? t.name.slice(family.name.length + 1)
      : t.name,
  );
  for (let count = Math.min(4, names.length); count > 1; count--) {
    const rest = names.length - count;
    const text = new Intl.ListFormat("en").format([
      ...names.slice(0, count),
      ...(rest ? [rest + " more"] : []),
    ]);
    if (text.length <= 64) return text;
  }
  return names.length > 1
    ? `${names[0]} and ${names.length - 1} more`
    : names[0];
}

export const familyCard = (family: {
  name: string;
  title: string;
  themes: Theme[];
}) =>
  renderCard({
    ...cardColors(family.themes[0]),
    eyebrow:
      family.themes.length === 1
        ? "Claude Code theme"
        : family.themes.length + " Claude Code themes",
    title: family.title,
    subtitle: [sampleNames(family)],
    colors: family.themes.length === 1 ? family.themes[0].colors : undefined,
    row: family.themes.length > 1 ? family.themes : undefined,
    preview: previewPath(family.themes[0]),
  });

export const pageCard = (page: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tiles?: Theme[];
  preview?: Theme;
  terminal?: boolean;
  /** Any other SVG in the repository to show on the right, such as a backdrop scene. */
  image?: string;
  /** A picture file in the repository. */
  picture?: string;
}) =>
  renderCard({
    ...(page.preview ? cardColors(page.preview) : brand),
    eyebrow: page.eyebrow,
    title: page.title,
    subtitle: [page.subtitle],
    tiles: page.tiles,
    picture: page.picture ? readFileSync(join(root, page.picture)) : undefined,
    preview:
      page.image ??
      (page.preview &&
        previewPath(page.preview, page.terminal ? "terminal" : "desktop")),
  });
