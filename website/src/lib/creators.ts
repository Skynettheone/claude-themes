// Themes made by other people, read from creators/<login>/<theme>/. The code stays in each
// creator's repository; this site holds only the listing and, where allowed, a picture.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import {
  listFolders,
  readListing,
  strayFiles,
} from "../../scripts/creators/listings.mjs";
import type { ListingData } from "../../scripts/creators/rules.mjs";
import { rowPicks, stagePicks } from "@/data/creator-picks";
import { moodPages } from "@/data/moods";
import { root } from "@/lib/catalog";
import { repo } from "@/lib/model";
import { fit, pageTitle } from "@/lib/seo";

export interface Listing extends ListingData {
  /** The creator's folder: their GitHub login in lowercase. */
  login: string;
  slug: string;
  hasStill: boolean;
  hasMotion: boolean;
}

const stray = strayFiles(root);
if (stray.length) throw new Error("Unexpected files: " + stray.join(", "));
const all: Listing[] = listFolders(root).map((folder: string) => {
  const { login, slug, files, data, problems } = readListing(root, folder);
  if (problems.length || !data)
    throw new Error(`creators/${folder}: ${problems.join(" ")}`);
  return {
    ...(data as ListingData),
    login,
    slug,
    hasStill: files.includes("preview.webp"),
    hasMotion: files.includes("preview.svg"),
  };
});

const picks = [...stagePicks.map(([id]) => id), ...rowPicks];
const pickOf = (l: Listing) => {
  const place = picks.indexOf(l.login + "/" + l.slug);
  return place < 0 ? picks.length : place;
};
/** One theme from each creator in turn, so no one fills the first rows. Picks lead. */
function dealt(list: Listing[]) {
  const best = (own: Listing[]) => Math.min(...own.map(pickOf));
  const own = [...Map.groupBy(list, (l) => l.login).values()]
    .map((theirs) =>
      theirs.toSorted(
        (a, b) =>
          Number(b.hasStill) - Number(a.hasStill) || pickOf(a) - pickOf(b),
      ),
    )
    .sort((a, b) => best(a) - best(b));
  const order: Listing[] = [];
  for (let turn = 0; order.length < list.length; turn++)
    order.push(...own.flatMap((theirs) => theirs[turn] ?? []));
  // Themes without a picture go last.
  return order.sort((a, b) => Number(b.hasStill) - Number(a.hasStill));
}
export const listings = dealt(all);
/**
 * The themes picked by hand that can still be shown, topped up from the rest. A creator can take
 * a theme or its picture down at any time, and that must never break a page.
 */
function chosen(ids: string[], taken: Listing[] = []) {
  const shown = listings.filter((l) => l.hasStill && !taken.includes(l));
  const found = ids.flatMap(
    (id) => shown.find((l) => `${l.login}/${l.slug}` === id) ?? [],
  );
  for (const l of shown) {
    if (found.length >= ids.length) break;
    const own = found.filter((other) => other.login === l.login);
    if (!found.includes(l) && own.length < 2) found.push(l);
  }
  return found;
}
/** The scenes on the homepage, and the part of each to keep in view on a phone. */
export const stage = chosen(stagePicks.map(([id]) => id)).map((listing) => ({
  listing,
  focus:
    stagePicks.find(([id]) => id === `${listing.login}/${listing.slug}`)?.[1] ??
    "50%",
}));
/** The cards under them. */
export const row = chosen(
  rowPicks,
  stage.map((s) => s.listing),
);

export interface Creator {
  login: string;
  /** As the creator writes it. */
  name: string;
  github: string;
  url?: string;
  listings: Listing[];
}
export const creators: Creator[] = [
  ...Map.groupBy(listings, (l) => l.login).values(),
]
  .map((own) => ({
    login: own[0].login,
    name: own[0].creator.name,
    github: own[0].creator.github,
    url: own.find((l) => l.creator.url)?.creator.url,
    listings: own,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
export const creatorOf = (listing: Listing) =>
  creators.find((c) => c.login === listing.login)!;

/** Moods with enough themes for a page of their own. */
export const inMood = (mood: string) =>
  listings.filter((l) => l.moods.includes(mood));
export const moodsShown = Object.keys(moodPages).filter(
  (mood) => inMood(mood).length >= 4,
);
export const moodPath = (mood: string) => `/animated-themes/${mood}/`;
export const creatorPath = (login: string) => `/creators/${login}/`;
export const listingPath = ({ login, slug }: Listing) =>
  `/creators/${login}/${slug}/`;
const media = ({ login, slug }: Listing, end: string) =>
  `/creator-media/${login}/${slug}${end}`;
export const stillPath = (l: Listing) => media(l, ".webp");
/** A lighter still for cards and small screens. */
export const smallStillPath = (l: Listing) => media(l, ".small.webp");
/** The lightest still, for phones and thumbnails. */
export const tinyStillPath = (l: Listing) => media(l, ".tiny.webp");
export const motionPath = (l: Listing) =>
  l.hasMotion ? media(l, ".svg") : undefined;
/** Whether our sample chat should be the light one, so it stays readable over the picture. */
export async function chatIsLight(l: Listing) {
  if (l.appearance !== "both") return l.appearance === "light";
  const { channels } = await sharp(readPicture(l, "preview.webp"))
    .resize(64, 40)
    .stats();
  const [r, g, b] = channels.map((channel) => channel.mean / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55;
}
export const readPicture = (l: Listing, file: string) =>
  readFileSync(join(root, "creators", l.login, l.slug, file));

export const appearanceLabel = {
  dark: "Dark",
  light: "Light",
  both: "Light and dark",
};
export const runsIn = (l: Listing) =>
  l.platforms.length === 2
    ? "Claude desktop app and terminal"
    : l.platforms[0] === "desktop"
      ? "Claude desktop app"
      : "Terminal";
export const licenseLabel = (l: Listing) =>
  l.license === "none"
    ? "No license given"
    : l.license + (l.preview ? "" : ", artwork not included");

/** What each kind of access means, in words. See scripts/creators/access.mjs. */
export const accessText: Record<string, { title: string; note: string }> = {
  look: {
    title: "Changes how Claude Code looks",
    note: "Colors, background and its own settings",
  },
  session: {
    title: "Sees session details",
    note: "Such as token use, limits, model or folder name",
  },
  chat: {
    title: "Takes part in your chat",
    note: "Runs when you send a prompt or Claude works, and could see or change what happens",
  },
  skills: {
    title: "Adds tools or skills",
    note: "Gives Claude new instructions, agents or tools",
  },
  files: {
    title: "Reads files or settings",
    note: "Files, settings or environment variables on your computer",
  },
  run: {
    title: "Writes files or runs programs",
    note: "Can change files or start other programs on your computer",
  },
  network: {
    title: "Uses the network",
    note: "Can send and receive data online",
  },
  unknown: {
    title: "Couldn't check everything",
    note: "Part of this theme can't be read automatically",
  },
};
export const checkedOn = (l: Listing) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(l.checked));
export const sourceUrl = (l: Listing) =>
  `https://github.com/${l.repo}/tree/${l.commit}` +
  (l.path && !l.path.endsWith(".zip") ? "/" + l.path : "");
export const correctionUrl = (l: Listing) =>
  repo +
  "/issues/new?" +
  new URLSearchParams({
    template: "listing.yml",
    title: `Listing: ${l.creator.github}/${l.slug}`,
    listing: `creators/${l.login}/${l.slug}`,
  });

const clip = (text: string, max = 60) =>
  text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "…";
export function listingTitle(l: Listing) {
  const base = `${l.name} by ${l.creator.name}`;
  const full = base + " for Claude Code";
  return clip(full.length <= 60 ? pageTitle(full) : base);
}
export const listingDescription = (l: Listing) =>
  fit([
    `${l.name} is ${l.motion === "animated" ? "an animated" : "a"} Claude Code theme by ${l.creator.name}.`,
    l.description,
    "See how it looks, what it can access and where to get it.",
  ]);
export const creatorTitle = (c: Creator) =>
  clip(pageTitle(`Claude Code themes by ${c.name}`));
export const creatorDescription = (c: Creator) =>
  fit([
    `${c.listings.length === 1 ? "A theme" : c.listings.length + " themes"} for Claude Code by ${c.name}.`,
    "See how each one looks, what it can access and where to get it.",
    `Includes ${new Intl.ListFormat("en").format(c.listings.slice(0, 3).map((l) => l.name))}.`,
  ]);
