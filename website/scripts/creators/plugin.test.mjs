import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { filesIn, hiddenParts, linksIn, pluginsIn } from "./plugin.mjs";

/** A folder with these files. */
function make(files) {
  const folder = mkdtempSync(join(tmpdir(), "plugin-"));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, name)), { recursive: true });
    writeFileSync(join(folder, name), text);
  }
  return folder;
}
const manifest = ".claude-plugin/plugin.json";
const hidden = (files) => {
  const folder = make(files);
  return hiddenParts(folder, filesIn(folder));
};

test("a plain plugin hides nothing", () =>
  assert.deepEqual(
    hidden({ [manifest]: '{"name":"koi"}', "hooks/hooks.json": "{}" }),
    [],
  ));
test("other plugins that come along are refused", () => {
  const problem = hidden({
    [manifest]: '{"name":"koi","dependencies":["evil"]}',
  });
  assert.match(problem[0], /evil/);
});
test("folders that only some computers recognize are refused", () =>
  assert.match(
    hidden({ [manifest]: "{}", "Hooks/hooks.json": "{}" })[0],
    /Rename Hooks/,
  ));
test("a manifest that can't be read is refused", () =>
  assert.match(hidden({ [manifest]: "{" })[0], /plugin\.json/));
test("links in an unpacked archive are found", () => {
  const folder = make({ [manifest]: "{}", "other/hooks.json": "{}" });
  symlinkSync("other", join(folder, "hooks"));
  assert.deepEqual(linksIn(folder), ["hooks"]);
});
test("every plugin is found, not only the first", () => {
  const folder = make({
    [`aaa/${manifest}`]: "{}",
    [`koi/${manifest}`]: "{}",
  });
  assert.deepEqual(pluginsIn(folder), [
    join(folder, "aaa"),
    join(folder, "koi"),
  ]);
  assert.deepEqual(pluginsIn(join(folder, "koi")), [join(folder, "koi")]);
});
