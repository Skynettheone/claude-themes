import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkCreators,
  checkRepository,
  turnOf,
} from "../monitor/src/creators.js";

const known = {
  repo: "ada/themes",
  commit: "abc",
  plugins: ["tide"],
  themes: ["ada/tide"],
};
const mit =
  "Permission is hereby granted, free of charge, to any person obtaining a copy of this software";
const market = (source, version) =>
  JSON.stringify({ plugins: [{ name: "tide", source, version }] });
const same = {
  "https://github.com/ada/themes/info/refs?service=git-upload-pack":
    new Response("refs"),
  "abc/LICENSE": mit,
  "HEAD/LICENSE": mit,
  "abc/.claude-plugin/marketplace.json": market("./tide", "1"),
  "HEAD/.claude-plugin/marketplace.json": market("./tide", "2"),
};
/** Answers from a list of files; anything else is a 404. */
const github = (files) => async (url) => {
  const found =
    files[url] ??
    files[url.replace("https://raw.githubusercontent.com/ada/themes/", "")];
  if (found instanceof Response) return found.clone();
  return found === undefined
    ? new Response("", { status: 404 })
    : new Response(found);
};
const check = (changes) =>
  checkRepository(known, github({ ...same, ...changes }));
const page = "https://github.com/ada/themes/info/refs?service=git-upload-pack";

test("a new version of a theme isn't a problem", async () =>
  assert.deepEqual(await check({}), []));
test("a repository that is gone", async () =>
  assert.match(
    (await check({ [page]: new Response("", { status: 401 }) }))[0],
    /ada\/tide.*gone/,
  ));
test("a repository that moved", async () =>
  assert.match(
    (
      await check({
        [page]: new Response("", {
          status: 301,
          headers: {
            location:
              "https://github.com/ada/new-home/info/refs?service=git-upload-pack",
          },
        }),
      })
    )[0],
    /moved to ada\/new-home/,
  ));
test("another license, or none", async () => {
  assert.match(
    (await check({ "HEAD/LICENSE": "CC0 1.0 Universal" }))[0],
    /from MIT to CC0-1\.0/,
  );
  assert.match(
    (await check({ "HEAD/LICENSE": undefined }))[0],
    /from MIT to none/,
  );
});
test("a license file under another name is found", async () =>
  assert.deepEqual(
    await check({
      "abc/LICENSE": undefined,
      "HEAD/LICENSE": undefined,
      "abc/LICENSE.md": mit,
      "HEAD/LICENSE.md": mit,
    }),
    [],
  ));
test("a plugin that installs from somewhere else, or gains a hook", async () => {
  const file = "HEAD/.claude-plugin/marketplace.json";
  assert.match(
    (await check({ [file]: market("./other") }))[0],
    /tide now installs/,
  );
  const hooked = JSON.stringify({
    plugins: [{ name: "tide", source: "./tide", hooks: {} }],
  });
  assert.match((await check({ [file]: hooked }))[0], /tide now installs/);
});
test("a repository that can't be read is reported, and the others still run", async () => {
  const sunday = new Date("2026-12-27T06:10:00Z");
  const list = [
    known,
    ...Array(6).fill({ ...known, repo: "x/y" }),
    { ...known, repo: "ada/down" },
  ];
  const get = github({
    ...same,
    "https://github.com/ada/down/info/refs?service=git-upload-pack":
      new Response("", { status: 503 }),
  });
  const problems = await checkCreators(list, sunday, get);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /ada\/down: couldn't be checked/);
});
test("every repository has one turn a week", () => {
  const list = Array.from({ length: 13 }, (_, i) => i);
  const week = Array.from({ length: 7 }, (_, i) =>
    turnOf(list, new Date(Date.UTC(2026, 11, 20 + i))),
  );
  assert.deepEqual(
    week.flat().sort((a, b) => a - b),
    list,
  );
});
