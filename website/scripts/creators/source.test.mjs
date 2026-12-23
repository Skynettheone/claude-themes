import assert from "node:assert/strict";
import { test } from "node:test";
import { findSource, licenseOf } from "./source.mjs";

const market = (source, name = "koi-pond") => ({
  name: "m",
  plugins: [{ name, source }],
});
const find = (source, path) =>
  findSource(market(source), { plugin: "koi-pond", repo: "a/b", path });

test("a folder that matches the listing", () => {
  assert.deepEqual(find("./themes/koi-pond", "themes/koi-pond"), {
    folder: "themes/koi-pond",
  });
  assert.deepEqual(find("./themes/koi-pond/", "themes/koi-pond"), {
    folder: "themes/koi-pond",
  });
  assert.deepEqual(find("./", undefined), { folder: "" });
});
test("a folder that differs says which path to use", () => {
  assert.match(find("./other", "themes/koi-pond").problem, /"path": "other"/);
  assert.match(find("./", "themes/koi-pond").problem, /Remove "path"/);
});
test("a plugin the marketplace doesn't have", () => {
  const found = findSource(market("./x", "carp"), {
    plugin: "koi-pond",
    repo: "a/b",
  });
  assert.match(found.problem, /koi-pond/);
});
test("an archive needs a checksum and the same repository", () => {
  const url = "https://github.com/a/b/releases/download/v1/koi-pond.zip";
  const sha256 = "a".repeat(64);
  assert.deepEqual(find({ source: "archive", url, sha256 }), {
    archive: { url, sha256 },
  });
  assert.match(find({ source: "archive", url }).problem, /checksum/);
  assert.match(
    find({ source: "archive", url: "https://x.com/a.zip", sha256 }).problem,
    /a\/b/,
  );
  assert.match(
    find({
      source: "archive",
      url: "https://github.com/a/b/../../evil/c/releases/download/v1/k.zip",
      sha256,
    }).problem,
    /a\/b/,
  );
});
test("any other source has to be a link", () => {
  for (const source of [
    { source: "github", repo: "c/d" },
    { source: "npm", package: "x" },
    "../x",
    undefined,
  ])
    assert.match(find(source).problem, /install\.link/);
});

test("licenses are read from their text", () => {
  const mit =
    'MIT License\n\nCopyright (c) 2026 x\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal\nin the Software without restriction';
  assert.equal(licenseOf(mit), "MIT");
  assert.equal(licenseOf(mit.replace("MIT License\n", "")), "MIT");
  assert.equal(
    licenseOf("   Apache License\n   Version 2.0, January 2004\n"),
    "Apache-2.0",
  );
  assert.equal(
    licenseOf("# PolyForm Noncommercial License 1.0.0"),
    "PolyForm-Noncommercial-1.0.0",
  );
  assert.equal(
    licenseOf("GNU GENERAL PUBLIC LICENSE\nVersion 3, 29 June 2007"),
    "GPL-3.0",
  );
  assert.equal(licenseOf("All rights reserved."), undefined);
});

test("a marketplace entry can't add code of its own", () => {
  const marketplace = market("./koi");
  marketplace.plugins[0].hooks = { SessionStart: [] };
  const found = findSource(marketplace, {
    plugin: "koi-pond",
    repo: "a/b",
    path: "koi",
  });
  assert.match(found.problem, /"hooks"/);
});
test("a marketplace can't point its folders somewhere else, or name a plugin twice", () => {
  const listing = { plugin: "koi-pond", repo: "a/b", path: "koi" };
  const moved = {
    ...market("./koi"),
    metadata: { pluginRoot: "./plugins" },
  };
  assert.match(findSource(moved, listing).problem, /pluginRoot/);
  const twice = market("./koi");
  twice.plugins.push({ name: "koi-pond", source: "./other" });
  assert.match(findSource(twice, listing).problem, /more than one/);
});
test("licenses that differ by one sentence are told apart", () => {
  const mit =
    'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to permit persons to whom the Software is furnished to do so';
  assert.equal(
    licenseOf(mit + ", subject to the following conditions:"),
    "MIT",
  );
  assert.equal(
    licenseOf(mit + '.\n\nTHE SOFTWARE IS PROVIDED "AS IS"'),
    "MIT-0",
  );
  const isc =
    "Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted";
  assert.equal(licenseOf(isc + ", provided that"), "ISC");
  assert.equal(licenseOf(isc + ".\n\nTHE SOFTWARE IS PROVIDED"), "0BSD");
});
