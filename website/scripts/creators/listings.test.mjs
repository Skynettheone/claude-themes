import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import sharp from "sharp";
import {
  checkFiles,
  listFolders,
  readListing,
  strayFiles,
} from "./listings.mjs";

const root = mkdtempSync(join(tmpdir(), "listings-"));
after(() => rmSync(root, { recursive: true, force: true }));
const folder = join(root, "creators/someone/scene");
mkdirSync(folder, { recursive: true });
const picture = (width, height, format = "webp") =>
  sharp({ create: { width, height, channels: 3, background: "#246" } })
    .toFormat(format)
    .toFile(join(folder, "preview.webp"));
const place = { directory: folder, files: ["preview.webp"] };

test("folders and stray files", () => {
  writeFileSync(join(root, "creators/notes.txt"), "x");
  writeFileSync(join(root, "creators/someone/run.sh"), "x");
  assert.deepEqual(listFolders(root), ["someone/scene"]);
  assert.deepEqual(strayFiles(root), [
    "creators/notes.txt",
    "creators/someone/run.sh",
  ]);
});
test("broken or missing theme.json", () => {
  assert.match(readListing(root, "someone/scene").problems[0], /theme\.json/);
  writeFileSync(join(folder, "theme.json"), "{ nope");
  assert.match(readListing(root, "someone/scene").problems[0], /valid JSON/);
});
test("a link to another file is refused", () => {
  symlinkSync("/etc/hostname", join(folder, "preview.svg"));
  assert.match(readListing(root, "someone/scene").problems[0], /preview\.svg/);
  rmSync(join(folder, "preview.svg"));
});
test("still pictures", async () => {
  await picture(1280, 800);
  assert.deepEqual(await checkFiles(place), []);
  await picture(800, 600);
  assert.match((await checkFiles(place)).join(), /800 x 600/);
  await picture(1280, 800, "png");
  assert.match((await checkFiles(place)).join(), /real WebP/);
  writeFileSync(join(folder, "preview.webp"), "not a picture");
  assert.match((await checkFiles(place)).join(), /real WebP/);
  writeFileSync(join(folder, "preview.webp"), Buffer.alloc(301 * 1024));
  assert.match((await checkFiles(place)).join(), /300 KB/);
});
