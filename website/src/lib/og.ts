// Open Graph images: 1200×630 cards drawn as SVG and rendered with sharp. The text uses the
// build machine's sans-serif and serif fonts, as the preview SVGs already do.
import sharp, { type OverlayOptions } from "sharp";
import { join } from "node:path";
import { groupOf, root } from "@/lib/catalog";
import { contrast, mix } from "@/lib/color";
import { previewPath, type Theme } from "@/lib/model";

export const ogWidth = 1200;
export const ogHeight = 630;

const sans = "DM Sans, Inter, Segoe UI, Helvetica, Arial, sans-serif";
const serif = "Lora, Georgia, Times New Roman, serif";
const brand = {
  background: "#24221f",
  foreground: "#f1ebe2",
  accent: "#eba282",
};
const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Breaks text into lines that fit `width`, estimating glyph width from the font size.
 * The estimate is generous because the build machine's fonts may run wider than ours. */
function wrap(text: string, size: number, width: number, bold = false) {
  const perLine = Math.floor(width / (size * (bold ? 0.62 : 0.56)));
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && (last + " " + word).length <= perLine)
      lines[lines.length - 1] = last + " " + word;
    else lines.push(word);
  }
  return { lines, fits: lines.every((line) => line.length <= perLine) };
}

/** The largest title size, from 68px down, that fits the width in `maxLines` lines. */
function fitTitle(text: string, width: number, maxLines = 3) {
  for (const size of [68, 60, 52, 46, 40, 34]) {
    const { lines, fits } = wrap(text, size, width, true);
    if (fits && lines.length <= maxLines) return { size, lines };
  }
  return { size: 30, lines: wrap(text, 30, width, true).lines.slice(0, 4) };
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
  const side = card.preview || card.tiles ? 456 : ogWidth - left * 2;
  const title = fitTitle(card.title, side);
  // Three subtitle lines fit when no swatch row sits below them.
  const subtitle = card.subtitle
    .flatMap((text) => wrap(text, 26, side).lines)
    .slice(0, card.colors || card.row ? 2 : 3);
  const titleTop = 150 + title.size * 0.82;
  const subtitleTop =
    titleTop + (title.lines.length - 1) * title.size * 1.1 + 52;
  const swatchTop = subtitleTop + (subtitle.length - 1) * 34 + 40;
  const parts = [
    `<rect width="${ogWidth}" height="${ogHeight}" fill="${background}"/>`,
    `<text x="${left}" y="110" font-family="${sans}" font-size="22" font-weight="700" letter-spacing="2.5" fill="${accent}">${escape(card.eyebrow.toUpperCase())}</text>`,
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
    `<text x="${left}" y="566" font-family="${serif}" font-size="32" font-weight="600" fill="${foreground}">Claude <tspan font-style="italic">Themes</tspan></text>`,
    `<text x="${left}" y="598" font-family="${sans}" font-size="19" fill="${muted}">claude-themes.skynettheone.me</text>`,
  ];
  const frame = { x: 576, y: 128, width: 576, height: 360 };
  if (card.preview)
    parts.push(
      `<rect x="${frame.x - 3}" y="${frame.y - 3}" width="${frame.width + 6}" height="${frame.height + 6}" rx="17" fill="${line}"/>`,
    );
  else if (card.tiles) {
    // A mosaic of up to 24 themes, six across.
    card.tiles.slice(0, 24).forEach((theme, i) => {
      parts.push(
        tile(theme, 600 + (i % 6) * 90, 118 + Math.floor(i / 6) * 90, 76, line),
      );
    });
  }
  const layers: OverlayOptions[] = [];
  if (card.preview) {
    // Previews are 960 wide at 72 dpi; drawing them at the frame's width is faster and
    // sharper than drawing them full size and scaling down.
    const image = await sharp(join(root, "." + card.preview), {
      density: (72 * frame.width) / 960,
    })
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
      (theme.family === "community" ? groupOf(theme).name : theme.familyName) +
        "  ·  " +
        appearance[theme.mode],
      theme.terminal ? "Desktop app and terminal" : "Desktop app",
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
}) =>
  renderCard({
    ...(page.preview ? cardColors(page.preview) : brand),
    eyebrow: page.eyebrow,
    title: page.title,
    subtitle: [page.subtitle],
    tiles: page.tiles,
    preview:
      page.preview &&
      previewPath(page.preview, page.terminal ? "terminal" : "desktop"),
  });
