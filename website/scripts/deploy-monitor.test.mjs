import assert from "node:assert/strict";
import { test } from "node:test";
import { isLaunch, monitorEnv } from "./deploy-monitor.mjs";

test("only Cloudflare's build of the main branch deploys the monitor", () => {
  assert.ok(isLaunch({ WORKERS_CI: "1", WORKERS_CI_BRANCH: "main" }));
  assert.ok(!isLaunch({ WORKERS_CI: "1", WORKERS_CI_BRANCH: "feat/x" }));
  assert.ok(!isLaunch({ WORKERS_CI_BRANCH: "main" }));
});
test("the monitor is never deployed under the site's name", () => {
  const env = monitorEnv({
    WRANGLER_CI_OVERRIDE_NAME: "claude-themes",
    WRANGLER_CI_MATCH_TAG: "tag",
    WRANGLER_OUTPUT_FILE_PATH: "/tmp/out",
    CLOUDFLARE_API_TOKEN: "token",
    PATH: "/bin",
  });
  assert.deepEqual(env, { CLOUDFLARE_API_TOKEN: "token", PATH: "/bin" });
});
