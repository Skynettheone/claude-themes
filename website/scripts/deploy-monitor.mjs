// Deploys the monitor with every launch, so it always knows the scripts of the live build.
// `wrangler deploy` runs this first, through "build" in wrangler.jsonc. It does nothing
// outside Cloudflare's build of the main branch; by hand, use `npm run deploy`.
import { execFileSync } from "node:child_process";

export const isLaunch = (env) =>
  Boolean(env.WORKERS_CI) && env.WORKERS_CI_BRANCH === "main";

/**
 * Cloudflare's build tells Wrangler which Worker it is deploying, and that wins over the
 * name in the config. Left in place, the monitor would be deployed over the site.
 */
export const monitorEnv = (env) =>
  Object.fromEntries(
    Object.entries(env).filter(
      ([name]) => !/^WRANGLER_(CI|OUTPUT)_/.test(name),
    ),
  );

if (import.meta.main && isLaunch(process.env)) {
  const run = (command, args) =>
    execFileSync(command, args, {
      stdio: "inherit",
      env: monitorEnv(process.env),
    });
  try {
    run("node", ["scripts/build-monitor.mjs"]);
    run("npx", ["wrangler", "deploy", "--config", "monitor/wrangler.jsonc"]);
  } catch (error) {
    // The site should still launch. Until the monitor is deployed it sends false alerts.
    console.error(
      `The monitor was NOT deployed. Run "npm run deploy:monitor". ${error.message}`,
    );
  }
}
