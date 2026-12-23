import assert from "node:assert/strict";
import { test } from "node:test";
import { changedPages } from "./index-now.mjs";

const pages = [
  "/",
  "/creators/",
  "/creators/ada/",
  "/creators/ada/tide/",
  "/creators/bo/hill/",
  "/families/nord/",
  "/families/tinted/page/2/",
  "/themes/nord/",
];
test("a creator's listing affects its pages", () =>
  assert.deepEqual(changedPages(["creators/ada/tide/theme.json"], pages), [
    "/creators/",
    "/creators/ada/",
    "/creators/ada/tide/",
  ]));
test("a color theme affects its page and family", () =>
  assert.deepEqual(changedPages(["previews/nord/nord-desktop.svg"], pages), [
    "/families/nord/",
    "/themes/nord/",
  ]));
test("an edit to the site affects the shared pages, not every theme", () =>
  assert.deepEqual(changedPages(["website/src/pages/index.astro"], pages), [
    "/",
    "/creators/",
    "/creators/ada/",
    "/families/nord/",
  ]));
test("other files, and pages that are gone, affect nothing", () =>
  assert.deepEqual(
    changedPages(["README.md", "creators/gone/x/theme.json"], ["/"]),
    [],
  ));
