import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, report } from "./stale.mjs";

const listing = {
  folder: "ada/tide",
  data: { repo: "ada/themes", license: "MIT", commit: "a".repeat(40) },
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
