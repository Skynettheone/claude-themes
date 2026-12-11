// Writes monitor/known-scripts.json from the build: the hash of every inline script and
// the list of pages, for the monitor Worker to compare the live site against.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { productionOrigin } from "../site.mjs";
import { pageScripts } from "./page-scripts.mjs";

const hashes = new Set();
const paths = [];
for (const file of readdirSync("dist", { recursive: true }).map(String)) {
  if (!file.endsWith(".html")) continue;
  const html = readFileSync(join("dist", file), "utf8");
  for (const { body } of pageScripts(html))
    if (body !== undefined)
      hashes.add(createHash("sha256").update(body).digest("base64"));
  if (file.endsWith("index.html"))
    paths.push("/" + file.replaceAll("\\", "/").replace(/index\.html$/, ""));
}
writeFileSync(
  join("monitor", "known-scripts.json"),
  JSON.stringify({ origin: productionOrigin, hashes: [...hashes], paths }),
);
console.log(
  `Monitor knows ${hashes.size} inline scripts across ${paths.length} pages.`,
);
