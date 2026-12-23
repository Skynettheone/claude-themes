import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, look, report } from "./stale.mjs";

const listing = {
  folder: "ada/tide",
  data: {
    repo: "ada/themes",
    license: "MIT",
    commit: "a".repeat(40),
    checked: "2026-01-01",
  },
};
const same = {
  name: "ada/themes",
  archived: false,
  license: "MIT",
  checkedVersion: "1",
  latestVersion: "1",
};
const cases = {
  ok: same,
  gone: undefined,
  moved: { ...same, name: "ada/new-home" },
  archived: { ...same, archived: true },
  relicensed: { ...same, license: "none" },
  changed: { ...same, latestVersion: "2" },
};
for (const [expected, repo] of Object.entries(cases))
  test(`a listing is reported as ${expected}`, () =>
    assert.equal(compare(listing.data, repo), expected));

test("letter case in a repository's name isn't a move", () =>
  assert.equal(compare(listing.data, { ...same, name: "Ada/Themes" }), "ok"));
test("a license we can't recognize isn't reported as a change", () =>
  assert.equal(compare(listing.data, { ...same, license: undefined }), "ok"));
test("an ordinary update waits until the check is a month old", () => {
  const updated = { ...same, latestVersion: "2" };
  const at = (day) => compare(listing.data, updated, new Date(day));
  assert.equal(at("2026-01-31"), "ok");
  assert.equal(at("2026-02-01"), "changed");
});
test("a new place to install from is reported right away", () =>
  assert.equal(
    compare(
      listing.data,
      { ...same, checkedEntry: "./koi", latestEntry: "./other" },
      new Date("2026-01-02"),
    ),
    "changed",
  ));
test("a rewritten history counts as a change", () =>
  assert.equal(
    compare(listing.data, { ...same, checkedVersion: undefined }),
    "changed",
  ));

test("the report groups listings and leaves out the ones that are fine", () => {
  const text = report([
    { ...listing, result: "ok" },
    { ...listing, folder: "ada/pond", result: "gone" },
    { ...listing, folder: "ada/hill", result: "changed" },
  ]);
  assert.match(text, /### The repository is gone\n\n- `ada\/pond`/);
  assert.match(text, /### The theme changed/);
  assert.doesNotMatch(text, /ada\/tide/);
});
test("there is no report when everything is fine", () =>
  assert.equal(report([{ ...listing, result: "ok" }]), ""));

test("a marketplace that sends people somewhere else counts as a change", async (t) => {
  const answers = (entry) => (url) => {
    const { pathname, searchParams } = new URL(url);
    const file = (text) => ({ content: Buffer.from(text).toString("base64") });
    if (pathname.endsWith("/license")) return file("CC0 1.0 Universal");
    if (pathname.endsWith("/commits")) return [{ sha: "same" }];
    if (pathname.endsWith("/marketplace.json"))
      return file(
        JSON.stringify({
          plugins: [
            { name: "carp", source: searchParams.get("ref") },
            searchParams.get("ref") === "main"
              ? entry
              : { name: "koi", source: "./koi" },
          ],
        }),
      );
    return { full_name: "a/b", archived: false, default_branch: "main" };
  };
  const check = async (repo, entry) => {
    const answer = answers(entry);
    t.mock.method(globalThis, "fetch", async (url) =>
      Response.json(answer(url)),
    );
    const data = {
      repo,
      path: "koi",
      commit: "c",
      license: "CC0-1.0",
      checked: new Date().toISOString().slice(0, 10),
      install: {
        command: `claude plugin install koi --marketplace ${repo}`,
      },
    };
    const found = await look(data);
    return compare(data, { ...found, name: repo });
  };
  assert.equal(await check("a/same", { name: "koi", source: "./koi" }), "ok");
  assert.equal(
    await check("a/moved", { name: "koi", source: "./other" }),
    "changed",
  );
});
