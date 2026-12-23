// Where an install command really gets a plugin from, and which license its repository has.

const useLink =
  'Use "install.link" with a page that explains the steps instead of "install.command".';
// Anything else in an entry, such as "hooks", would add code that isn't in the plugin's folder.
const described = new Set(
  `name displayName source description version author homepage repository license keywords
   category tags`.split(/\s+/),
);
const clean = (folder) => folder.replace(/^\.\//, "").replace(/\/+$/, "");

/**
 * The folder or archive a marketplace installs a plugin from, or what is wrong.
 * @param {any} marketplace The parsed .claude-plugin/marketplace.json.
 * @param {{ plugin: string, repo: string, path?: string }} listing
 * @returns {{ folder?: string, archive?: { url: string, sha256: string }, problem?: string }}
 */
export function findSource(marketplace, { plugin, repo, path }) {
  const entries = Array.isArray(marketplace?.plugins)
    ? marketplace.plugins.filter((p) => p?.name === plugin)
    : [];
  const [entry] = entries;
  if (!entry)
    return { problem: `${repo} has no plugin named "${plugin}". ${useLink}` };
  if (entries.length > 1)
    return { problem: `${repo} has more than one plugin named "${plugin}".` };
  if (marketplace.metadata?.pluginRoot !== undefined)
    return {
      problem: `The marketplace of ${repo} uses "pluginRoot", which we can't follow. Write the full folder in "source", or ${useLink[0].toLowerCase() + useLink.slice(1)}`,
    };
  const extra = Object.keys(entry).filter((key) => !described.has(key));
  if (extra.length)
    return {
      problem: `The marketplace entry of "${plugin}" sets ${extra.map((key) => `"${key}"`).join(", ")}. Move that into the plugin itself, so it can be checked.`,
    };
  const { source } = entry;
  if (typeof source === "string" && !source.split("/").includes("..")) {
    const folder = clean(source === "." ? "./" : source);
    if (folder === (path ?? "")) return { folder };
    return {
      problem: folder
        ? `"${plugin}" installs from another folder. Use "path": "${folder}".`
        : `"${plugin}" installs from the top of the repository. Remove "path".`,
    };
  }
  if (source?.source === "archive") {
    const unknown = Object.keys(source).filter(
      (key) => !["source", "url", "sha256"].includes(key),
    );
    if (unknown.length)
      return {
        problem: `The archive of "${plugin}" sets "${unknown[0]}", which we can't follow. ${useLink}`,
      };
    let url;
    try {
      url = new URL(source.url);
    } catch {}
    if (
      url?.origin !== "https://github.com" ||
      !url.pathname.startsWith(`/${repo}/releases/download/`)
    )
      return {
        problem: `"${plugin}" installs an archive that isn't a release of ${repo}. ${useLink}`,
      };
    if (!/^[a-f\d]{64}$/i.test(source.sha256 ?? ""))
      return {
        problem: `"${plugin}" installs an archive without a checksum, so it could change. ${useLink}`,
      };
    return { archive: { url: url.href, sha256: source.sha256.toLowerCase() } };
  }
  return { problem: `"${plugin}" installs from somewhere else. ${useLink}` };
}

/** @type {[RegExp, string][]} */
const licenses = [
  [/PolyForm Noncommercial License 1\.0\.0/i, "PolyForm-Noncommercial-1.0.0"],
  [/GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3/i, "AGPL-3.0"],
  [/GNU LESSER GENERAL PUBLIC LICENSE\s+Version 3/i, "LGPL-3.0"],
  [/GNU GENERAL PUBLIC LICENSE\s+Version 3/i, "GPL-3.0"],
  [/GNU GENERAL PUBLIC LICENSE\s+Version 2/i, "GPL-2.0"],
  [/Apache License\s+Version 2\.0/i, "Apache-2.0"],
  [/Mozilla Public License Version 2\.0/i, "MPL-2.0"],
  [/CC0 1\.0 Universal/i, "CC0-1.0"],
  [/This is free and unencumbered software/i, "Unlicense"],
  [/the Software is furnished to do so\. THE SOFTWARE/i, "MIT-0"],
  [
    /for any purpose with or without fee is hereby granted\. THE SOFTWARE/i,
    "0BSD",
  ],
  [
    /Permission is hereby granted, free of charge, to any person obtaining a copy of this software/i,
    "MIT",
  ],
  [
    /Permission to use, copy, modify, and\/or distribute this software for any purpose with or without fee/i,
    "ISC",
  ],
  [
    /Redistribution and use in source and binary forms[\s\S]*Neither the name/i,
    "BSD-3-Clause",
  ],
  [/Redistribution and use in source and binary forms/i, "BSD-2-Clause"],
];

/** The SPDX name of a license's text, or undefined when we don't recognize it. */
export const licenseOf = (text) =>
  licenses.find(([pattern]) => pattern.test(text.replace(/\s+/g, " ")))?.[1];

/** The license files of a repository, with its main one first. */
export const licenseFiles = (names) =>
  names
    .filter((name) => /^(licen[cs]e|copying)([-_.].*)?$/i.test(name))
    .sort(
      (a, b) =>
        Number(/[-_]/.test(a)) - Number(/[-_]/.test(b)) || a.localeCompare(b),
    );

/**
 * How a marketplace installs a plugin, as text to compare. Its version and descriptions are
 * left out, since they change with every update.
 * @param {string | undefined} text The marketplace.json, if there is one.
 * @param {string} plugin
 */
export function installEntry(text, plugin) {
  if (text === undefined) return "none";
  try {
    const { plugins, metadata } = JSON.parse(text);
    const entries = plugins
      .filter((entry) => entry.name === plugin)
      .map((entry) =>
        Object.entries(entry).filter(
          ([key]) => key === "source" || !described.has(key),
        ),
      );
    return JSON.stringify([entries, metadata?.pluginRoot]);
  } catch {
    return "broken";
  }
}
