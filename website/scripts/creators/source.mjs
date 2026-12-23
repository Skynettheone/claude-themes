// Where an install command really gets a plugin from, and which license its repository has.

const useLink =
  'Use "install.link" with a page that explains the steps instead of "install.command".';
const clean = (folder) => folder.replace(/^\.\//, "").replace(/\/+$/, "");

/**
 * The folder or archive a marketplace installs a plugin from, or what is wrong.
 * @param {any} marketplace The parsed .claude-plugin/marketplace.json.
 * @param {{ plugin: string, repo: string, path?: string }} listing
 * @returns {{ folder?: string, archive?: { url: string, sha256: string }, problem?: string }}
 */
export function findSource(marketplace, { plugin, repo, path }) {
  const entry = marketplace?.plugins?.find?.((p) => p.name === plugin);
  if (!entry)
    return { problem: `${repo} has no plugin named "${plugin}". ${useLink}` };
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
