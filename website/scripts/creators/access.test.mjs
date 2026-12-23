import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { accessOf } from "./access.mjs";

// Real reports from `claude plugin validate --json`, cut down to the parts we read.
const report = (name) =>
  JSON.parse(
    readFileSync(new URL(`./fixtures/${name}.json`, import.meta.url), "utf8"),
  );
const using = (change) => {
  const plain = report("koi-pond");
  Object.assign(plain.contents[0].modules[0].uses, change);
  return plain;
};

test("a theme that only sets colors and a scene", () => {
  assert.deepEqual(accessOf(report("koi-pond")), ["look"]);
});
test("a theme that reads usage and turns", () => {
  assert.deepEqual(accessOf(report("tide-line")), ["look", "session", "chat"]);
});
test("a harmless-looking theme with a shell hook runs programs", () => {
  assert.deepEqual(accessOf(report("hidden-hook")), ["look", "run"]);
});
test("a theme that reads files and runs git", () => {
  const access = accessOf(report("moondragon"));
  assert.ok(access.includes("files") && access.includes("run"));
  assert.ok(!access.includes("unknown"), access.join());
});
test("a theme that uses the network", () => {
  assert.ok(accessOf(report("skins")).includes("network"));
});
test("writing files counts as more than reading them", () => {
  assert.deepEqual(accessOf(using({ calls: ["fs.read"] })), ["look", "files"]);
  assert.deepEqual(accessOf(using({ calls: ["fs.write"] })), ["look", "run"]);
});
test("environment variables", () => {
  const env = (reads, writes) => accessOf(using({ env: { reads, writes } }));
  assert.deepEqual(env(["HOME"], []), ["look", "files"]);
  assert.deepEqual(env([], ["PATH"]), ["look", "run"]);
});
test("a named host counts as the network", () => {
  const named = {
    ...report("koi-pond"),
    hosts: { named: [{ host: "a.com" }] },
  };
  assert.deepEqual(accessOf(named), ["look", "network"]);
});
for (const part of ["mcpServers", "lspServers", "monitors", "bin", "hooks"])
  test(`shipped ${part} run programs`, () => {
    const plain = report("koi-pond");
    plain.provides[part] = [{ name: "x" }];
    assert.deepEqual(accessOf(plain), ["look", "run"]);
  });
test("shipped skills are named", () => {
  const plain = report("koi-pond");
  plain.provides.skills = ["x"];
  assert.deepEqual(accessOf(plain), ["look", "skills"]);
});
test("anything we don't know is reported, never hidden", () => {
  const unknown = ["look", "unknown"];
  assert.deepEqual(accessOf(using({ calls: ["teleport.now"] })), unknown);
  assert.deepEqual(accessOf(using({ events: ["teleport.done"] })), unknown);
  const part = report("koi-pond");
  part.provides.rockets = ["x"];
  assert.deepEqual(accessOf(part), unknown);
  const wasm = report("koi-pond");
  wasm.contents[0].wasm = ["a.wasm"];
  assert.deepEqual(accessOf(wasm), unknown);
  const runs = report("koi-pond");
  runs.runs.somethingNew = ["x"];
  assert.deepEqual(accessOf(runs), ["look", "run"]);
});
test("a module without a report, and a failed report, can't be checked", () => {
  const missing = report("koi-pond");
  missing.contents = [];
  assert.deepEqual(accessOf(missing), ["look", "unknown"]);
  const extra = report("koi-pond");
  extra.provides.modules.push({ path: "hooks/second.ts" });
  assert.ok(accessOf(extra).includes("unknown"));
  assert.ok(
    accessOf({ ...report("koi-pond"), success: false }).includes("unknown"),
  );
  assert.deepEqual(accessOf({}), ["look", "unknown"]);
});
