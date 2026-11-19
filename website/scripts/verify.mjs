import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = (path) => readFileSync(join("dist", path), "utf8");
const catalog = JSON.parse(read("catalog.json"));
const marketplace = JSON.parse(
  readFileSync("../.claude-plugin/marketplace.json", "utf8"),
);
const expected = marketplace.plugins.filter((p) =>
  p.source.startsWith("./themes/"),
);
assert.equal(
  catalog.length,
  expected.length,
  "Catalog differs from marketplace",
);
const pages = new Set(["/"]);
const titles = new Set();
for (const url of pages) {
  const html = read(url + "index.html");
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(
    title && !titles.has(title),
    "Missing or duplicate title at " + url,
  );
  titles.add(title);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(
    new URL(canonical).pathname,
    url,
    "Incorrect canonical at " + url,
  );
  for (const [, path] of html.matchAll(
    /\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g,
  )) {
    if (path.endsWith("/")) pages.add(path);
    else
      assert.ok(
        existsSync(join("dist", path)),
        "Missing " + path + " on " + url,
      );
  }
}
for (const { name, source } of expected) {
  const path = "/themes/" + name + "/";
  assert.ok(pages.has(path), "Unreachable " + path);
  const html = read(path + "index.html");
  assert.ok(
    html.includes(
      "claude plugin install " +
        name +
        " --marketplace Skynettheone/claude-themes",
    ),
  );
  assert.ok(html.includes("/tree/main/" + source.slice(2)));
  assert.ok(existsSync(join("dist/social", name + ".png")));
}
assert.ok(existsSync("dist/pagefind/pagefind.js"));
assert.ok(existsSync("dist/sitemap-index.xml"));
const files = readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
}).filter((entry) => entry.isFile()).length;
assert.ok(files <= 20000, "Cloudflare Pages Free file limit exceeded");
console.log(
  `Verified ${catalog.length} themes, ${pages.size} reachable pages, and ${files} published files.`,
);
