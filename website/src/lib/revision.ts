import { execFileSync } from "node:child_process";

let cached: string | undefined;

/**
 * The commit being built, so terminal downloads link to this build's files. Cloudflare Pages
 * provides it; locally Git is asked once, and links fall back to main if Git can't answer.
 */
export function revision() {
  if (cached) return cached;
  cached = process.env.CF_PAGES_COMMIT_SHA;
  if (!cached)
    try {
      cached = execFileSync("git", ["rev-parse", "HEAD"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 10_000,
      }).trim();
    } catch {
      console.warn(
        "[claude-themes] git rev-parse HEAD failed; terminal links will point at main.",
      );
      cached = "main";
    }
  return cached;
}
