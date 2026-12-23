// The rules for a listing in creators/<login>/<theme>/. The pull request check and the site
// build both use them, so a listing that passes the check always builds.

export const moods = [
  "calm",
  "focus",
  "nature",
  "space",
  "city",
  "retro",
  "playful",
  "seasonal",
];

/** What a theme can access, from least to most. See access.mjs. */
export const accessKinds = [
  "look",
  "session",
  "chat",
  "skills",
  "files",
  "run",
  "network",
  "unknown",
];

/**
 * @typedef {object} ListingData
 * @property {string} name
 * @property {string} description
 * @property {{ name: string, github: string, url?: string }} creator
 * @property {string} [collection] The set the theme belongs to.
 * @property {string} repo owner/name on GitHub.
 * @property {string} [path] The plugin's folder, or its zip file, in the repository.
 * @property {string} commit The full commit that was checked.
 * @property {string} license An SPDX name, or "none".
 * @property {"animated" | "still"} motion
 * @property {"dark" | "light" | "both"} appearance
 * @property {("desktop" | "terminal")[]} platforms
 * @property {string[]} moods
 * @property {{ command?: string, then?: string, link?: string }} install
 * @property {string[]} access
 * @property {string} checked The day of the check, as YYYY-MM-DD.
 * @property {"license" | "creator"} [preview] Why the site may show the picture.
 * @property {"scene" | "app"} [previewShows] Whether the picture already has a chat in it.
 * @property {"creator" | "library"} addedBy
 */

const login = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const repoName = /^[\w.-]+\/[\w.-]+$/;
const slugName = /^[a-z\d]+(?:-[a-z\d]+)*$/;
const command =
  /^claude plugin install ([a-z\d][a-z\d-]*) --marketplace ([\w.-]+\/[\w.-]+)$/;
// Not commands that install or change other things.
const followUp =
  /^\/(?!(?:plugins?|marketplace|mcp|hooks|permissions|allowed-tools|config|settings|add-dir)(?: |$))[a-z\d-]+(?: [a-z\d-]+){0,3}$/;

const text = (max) => (value) =>
  typeof value === "string" &&
  value.trim() === value &&
  value.length > 0 &&
  value.length <= max &&
  // Invisible characters can hide or turn around text, except the one that joins emoji.
  !/[\p{Cc}<>]|(?!\u200D)\p{Cf}/u.test(value);
const oneOf = (options) => (value) => options.includes(value);
const someOf = (options, max) => (value) =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.length <= max &&
  new Set(value).size === value.length &&
  value.every((item) => options.includes(item));
const isObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);
export const isLink = (value) => {
  if (typeof value !== "string" || /[\s<>"]/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
};
const isDay = (value) =>
  typeof value === "string" &&
  /^\d{4}-\d\d-\d\d$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().startsWith(value);

/** The plugin name and marketplace in an install command, or undefined. */
export function parseCommand(value) {
  const match = typeof value === "string" ? value.match(command) : null;
  return match ? { plugin: match[1], marketplace: match[2] } : undefined;
}

// Field: [required, check, what it must be].
const fields = {
  name: [true, text(40), "text of up to 40 characters"],
  description: [true, text(160), "text of up to 160 characters"],
  creator: [true, isObject, 'an object with "name" and "github"'],
  collection: [false, text(40), "text of up to 40 characters"],
  repo: [
    true,
    (v) => typeof v === "string" && repoName.test(v),
    'a GitHub repository written as "owner/name"',
  ],
  path: [
    false,
    (v) =>
      text(200)(v) &&
      !v.startsWith("/") &&
      !v.includes("\\") &&
      v.split("/").every((part) => part && part !== ".." && part !== "."),
    "the plugin's folder or zip file inside the repository, without a leading / or ..",
  ],
  commit: [
    true,
    (v) => typeof v === "string" && /^[a-f\d]{40}$/.test(v),
    "a full commit of 40 lowercase letters and numbers",
  ],
  license: [
    true,
    (v) => typeof v === "string" && /^[A-Za-z\d.+-]{2,40}$/.test(v),
    'an SPDX name such as "MIT", or "none"',
  ],
  motion: [true, oneOf(["animated", "still"]), '"animated" or "still"'],
  appearance: [
    true,
    oneOf(["dark", "light", "both"]),
    '"dark", "light" or "both"',
  ],
  platforms: [
    true,
    someOf(["desktop", "terminal"], 2),
    'a list with "desktop", "terminal" or both',
  ],
  moods: [
    true,
    someOf(moods, 3),
    "a list of one to three of: " + moods.join(", "),
  ],
  install: [true, isObject, 'an object with "command" or "link"'],
  access: [
    true,
    someOf(accessKinds, accessKinds.length),
    "a list of: " + accessKinds.join(", "),
  ],
  checked: [true, isDay, "the day of the check, written as 2026-12-31"],
  preview: [
    false,
    oneOf(["license", "creator"]),
    '"license" if the license covers the artwork, or "creator" if the creator allows it',
  ],
  previewShows: [
    false,
    oneOf(["scene", "app"]),
    '"scene" for the scene alone, or "app" if the picture already shows a chat',
  ],
  addedBy: [true, oneOf(["creator", "library"]), '"creator" or "library"'],
};
const known = (value, keys) =>
  Object.keys(value).filter((key) => !keys.includes(key));

/**
 * Everything wrong with a listing, as messages that say what to change.
 * @param {any} data The parsed theme.json.
 * @param {{ login: string, slug: string, files: string[] }} place Its folders and files.
 * @returns {string[]}
 */
export function checkListing(data, place) {
  if (!isObject(data)) return ["theme.json must hold one JSON object."];
  const problems = [];
  if (!slugName.test(place.slug))
    problems.push(
      `The theme's folder "${place.slug}" must use lowercase letters, numbers and single dashes.`,
    );
  for (const key of known(data, Object.keys(fields)))
    problems.push(`"${key}" isn't a field a listing can have. Remove it.`);
  const wrong = new Set();
  for (const [key, [required, check, expected]] of Object.entries(fields)) {
    if (data[key] === undefined ? !required : check(data[key])) continue;
    wrong.add(key);
    problems.push(`"${key}" must be ${expected}.`);
  }
  if (!wrong.has("creator")) problems.push(...checkCreator(data, place));
  if (!wrong.has("install")) problems.push(...checkInstall(data));
  if (!wrong.has("preview")) problems.push(...checkPictures(data, place));
  const allowed = ["theme.json", "preview.webp", "preview.svg"];
  for (const file of place.files.filter((f) => !allowed.includes(f)))
    problems.push(
      `Remove ${file}. The folder holds only ${allowed.join(", ")}.`,
    );
  return problems;
}

function checkCreator({ creator }, place) {
  for (const key of known(creator, ["name", "github", "url"]))
    return [`"creator.${key}" isn't a field a listing can have. Remove it.`];
  if (!text(60)(creator.name))
    return ['"creator.name" must be text of up to 60 characters.'];
  if (typeof creator.github !== "string" || !login.test(creator.github))
    return ['"creator.github" must be a GitHub login, without the @.'];
  if (creator.url !== undefined && !isLink(creator.url))
    return ['"creator.url" must be an https:// link.'];
  if (creator.github.toLowerCase() !== place.login)
    return [
      `Move the listing to creators/${creator.github.toLowerCase()}/${place.slug}/, so the folder matches "creator.github".`,
    ];
  return [];
}

function checkInstall({ install, repo }) {
  for (const key of known(install, ["command", "then", "link"]))
    return [`"install.${key}" isn't a field a listing can have. Remove it.`];
  if ((install.command === undefined) === (install.link === undefined))
    return ['"install" must have either a "command" or a "link", not both.'];
  if (install.link !== undefined) {
    if (install.then !== undefined)
      return ['"install.then" only goes with "install.command".'];
    return isLink(install.link)
      ? []
      : ['"install.link" must be an https:// link.'];
  }
  const parsed = parseCommand(install.command);
  if (!parsed)
    return [
      `"install.command" must be exactly: claude plugin install <plugin> --marketplace ${repo}. For other steps, use "install.link".`,
    ];
  if (parsed.marketplace !== repo)
    return [
      `"install.command" must install from ${repo}, the repository this listing names.`,
    ];
  if (
    install.then !== undefined &&
    (typeof install.then !== "string" || !followUp.test(install.then))
  )
    return [
      '"install.then" must be one slash command, such as "/neon rooftop".',
    ];
  return [];
}

// Licenses that let us show the artwork, as long as we name the creator.
const showable =
  /^(MIT|MIT-0|ISC|Apache-2\.0|BSD-[23]-Clause|0BSD|Unlicense|CC0-1\.0|CC-BY(-SA)?-4\.0)$/;

function checkPictures({ preview, license }, { files }) {
  const still = files.includes("preview.webp");
  const motion = files.includes("preview.svg");
  if (motion && !still)
    return ["Add preview.webp, a still picture to go with preview.svg."];
  if (preview && !still)
    return ['Add preview.webp, or remove "preview" if there is no picture.'];
  if (preview === "license" && !showable.test(license))
    return [
      `The ${license} license doesn't cover showing the picture. Use "preview": "creator" if the creator allows it, or remove the picture.`,
    ];
  if (still && !preview)
    return [
      'Add "preview": "license" if the license covers the artwork, or "creator" if you made it and allow us to show it.',
    ];
  return [];
}
