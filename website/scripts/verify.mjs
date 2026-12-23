import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { productionOrigin } from "../site.mjs";
import { listFolders, readListing } from "./creators/listings.mjs";

const read = (path) => readFileSync(join("dist", path), "utf8");
const decode = (html) =>
  html
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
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
  assert.equal(
    [...html.matchAll(/<h1\b/g)].length,
    1,
    "Expected one main heading at " + url,
  );
  assert.match(
    html,
    /<meta name="description" content="[^"]+"/,
    "Missing description at " + url,
  );
  const branchPreview = Boolean(
    process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main",
  );
  assert.equal(
    html.includes('name="robots" content="noindex"'),
    branchPreview,
    "Incorrect indexing policy at " + url,
  );
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(
    title && !titles.has(title),
    "Missing or duplicate title at " + url,
  );
  titles.add(title);
  // Search results show about 60 characters of a title and 160 of a description.
  assert.ok(
    decode(title).length <= 60,
    `Title over 60 characters at ${url}: ${decode(title)}`,
  );
  const description = decode(
    html.match(/<meta name="description" content="([^"]+)"/)[1],
  );
  assert.ok(
    description.length >= 70 && description.length <= 160,
    `Description of ${description.length} characters at ${url}`,
  );
  // Every page shares a 1200×630 card, with the same image for X.
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(
    image?.startsWith(productionOrigin + "/social/"),
    "Missing Open Graph image at " + url,
  );
  const png = readFileSync(join("dist", new URL(image).pathname));
  assert.deepEqual(
    [png.readUInt32BE(16), png.readUInt32BE(20)],
    [1200, 630],
    "Open Graph image isn't 1200×630 at " + url,
  );
  assert.match(html, /<meta property="og:image:alt" content="[^"]+"/);
  assert.ok(
    html.includes(`<meta name="twitter:image" content="${image}"`),
    "Missing X image at " + url,
  );
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(
    canonical,
    new URL(url, productionOrigin).href,
    "Incorrect canonical origin at " + url,
  );
  const data = html.match(
    /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
  )?.[1];
  assert.ok(data, "Missing structured data at " + url);
  const graph = JSON.parse(data)["@graph"];
  assert.ok(
    graph.some(
      (node) => node.url === canonical && node["@id"] === canonical + "#page",
    ),
    "Missing page identity at " + url,
  );
  if (url === "/")
    assert.ok(
      graph.some(
        (node) => node["@type"] === "WebSite" && node.name === "Claude Themes",
      ),
    );
  if (/^\/themes\/[^/]+\/$/.test(url)) {
    const trail = graph.find((node) => node["@type"] === "BreadcrumbList");
    assert.equal(trail?.itemListElement.at(-1)?.item, canonical);
    assert.ok(
      graph.some((node) => node["@type"] === "FAQPage"),
      "Missing FAQ at " + url,
    );
  }
  // FAQ structured data must match questions shown on the page.
  const text = decode(html);
  for (const node of graph.filter((node) => node["@type"] === "FAQPage"))
    for (const { name } of node.mainEntity)
      assert.ok(
        text.includes(">" + name + "<"),
        `FAQ question not shown at ${url}: ${name}`,
      );
  const list = graph.find((node) => node.mainEntity?.["@type"] === "ItemList");
  for (const item of list?.mainEntity.itemListElement ?? [])
    assert.ok(
      existsSync(join("dist", new URL(item.url).pathname, "index.html")),
      `Listed item ${item.url} doesn't exist at ${url}`,
    );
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
// Creators' themes: every page credits its creator, says what the theme can access, and links
// to a way to correct or remove it.
const listings = listFolders("..").map((folder) => readListing("..", folder));
assert.ok(listings.length > 0, "No creator themes");
const accessTitles = {
  look: "Changes how Claude Code looks",
  session: "Sees session details",
  chat: "Takes part in your chat",
  skills: "Adds tools or skills",
  files: "Reads files or settings",
  run: "Writes files or runs programs",
  network: "Uses the network",
  unknown: "Couldn't check everything",
};
for (const { login, slug, data, files } of listings) {
  const path = `/creators/${login}/${slug}/`;
  assert.ok(pages.has(path), "Unreachable " + path);
  const html = read(path + "index.html");
  const shown = decode(html);
  for (const [what, text] of Object.entries({
    creator: ">" + data.creator.name + "</a>",
    profile: `href="https://github.com/${data.creator.github}"`,
    repository: `href="https://github.com/${data.repo}"`,
    source: `href="https://github.com/${data.repo}/tree/${data.commit}`,
    license: data.license === "none" ? "No license given" : data.license,
    version: data.commit.slice(0, 7),
    "correction link": "template=listing.yml",
    "safety note": "isn't a safety guarantee",
    install: data.install.command ?? data.install.link,
  }))
    assert.ok(shown.includes(text), `Missing ${what} on ${path}`);
  assert.deepEqual(
    [...html.matchAll(/data-access="(\w+)"/g)].map((match) => match[1]),
    data.access,
    "Wrong access on " + path,
  );
  for (const kind of data.access)
    assert.ok(shown.includes(accessTitles[kind]), `Missing ${kind} on ${path}`);
  assert.ok(
    !html.includes("Skynettheone/claude-themes</code>"),
    path + " must not offer our own marketplace",
  );
  const media = `dist/creator-media/${login}/${slug}`;
  for (const [file, ends] of [
    ["preview.webp", [".webp", ".small.webp", ".tiny.webp"]],
    ["preview.svg", [".svg"]],
  ])
    for (const end of ends)
      assert.equal(
        existsSync(media + end),
        files.includes(file),
        `Wrong pictures for ${path}`,
      );
}
// Every card names its creator, wherever it appears.
for (const url of pages)
  for (const [card] of read(url + "index.html").matchAll(
    /<article class="creator-card"[\s\S]*?<\/article>/g,
  ))
    assert.match(
      card,
      /by\s*<a href="\/creators\/[^"/]+\/"[^>]*>[^<]+<\/a>/,
      "A card without its creator on " + url,
    );
// The homepage leads with creators, credits every one, and shares the row fairly.
const homepage = read("index.html");
const cardCreators = [
  ...homepage.matchAll(
    /class="creator-card"[\s\S]*?by\s*<a href="\/creators\/([^"/]+)\/"/g,
  ),
].map((match) => match[1]);
assert.equal(cardCreators.length, 8, "The homepage shows eight creator themes");
for (const login of cardCreators)
  assert.ok(
    cardCreators.filter((other) => other === login).length <= 2,
    `Too many homepage themes from ${login}`,
  );
for (const [pick] of homepage.matchAll(/<button[^>]*data-pick[^>]*>/g))
  assert.match(pick, /data-by="[^"]+"/, "A scene without its creator");
assert.ok(
  homepage.indexOf('id="stage"') < homepage.indexOf('id="archive"'),
  "Creators' themes come before the color library",
);
assert.match(
  homepage,
  new RegExp(`id="results"[^>]*>\\s*${catalog.length} themes`),
);
assert.match(
  read("_headers"),
  /^\/creator-media\/\*\r?\n\s+Content-Security-Policy: default-src 'none';[^\n]*sandbox/m,
  "Creators' pictures must not be able to run scripts",
);
assert.ok(existsSync("dist/pagefind/pagefind.js"));
const locations = (xml) =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
const sitemapUrls = new Set();
assert.ok(
  read("sitemap-index.xml").includes(productionOrigin + "/theme-images.xml"),
);
const images = [
  ...read("theme-images.xml").matchAll(/<image:loc>([^<]+)<\/image:loc>/g),
].map((match) => match[1]);
const expectedImages = catalog.flatMap((t) =>
  (t.terminal ? ["desktop", "terminal"] : ["desktop"]).map(
    (view) =>
      productionOrigin +
      "/previews/" +
      t.family +
      "/" +
      t.slug +
      "-" +
      view +
      ".svg",
  ),
);
for (const folder of listFolders(".."))
  if (readListing("..", folder).files.includes("preview.webp"))
    expectedImages.push(`${productionOrigin}/creator-media/${folder}.webp`);
assert.deepEqual(new Set(images), new Set(expectedImages));
for (const sitemap of locations(read("sitemap-index.xml"))) {
  assert.equal(sitemap.origin, productionOrigin);
  for (const url of locations(read(sitemap.pathname)))
    sitemapUrls.add(url.href);
}
assert.deepEqual(
  sitemapUrls,
  new Set([...pages].map((path) => new URL(path, productionOrigin).href)),
);
assert.ok(read("404.html").includes('name="robots" content="noindex"'));
assert.ok(
  read("robots.txt").includes(
    "Sitemap: " + productionOrigin + "/sitemap-index.xml",
  ),
);
assert.ok(read("llms.txt").includes(productionOrigin + "/terminal-themes/"));
assert.ok(
  read("llms.txt").includes(productionOrigin + "/llms-full.txt"),
  "llms.txt must link the full reference",
);
const fullReference = read("llms-full.txt");
for (const { slug, family, terminal } of catalog) {
  assert.ok(
    fullReference.includes(`(${productionOrigin}/themes/${slug}/)`) &&
      fullReference.includes(
        `\`claude plugin install ${slug} --marketplace Skynettheone/claude-themes\``,
      ),
    "llms-full.txt is missing " + slug,
  );
  // llms-full.txt says every terminal palette ships these color schemes.
  if (terminal)
    for (const file of [
      "alacritty.toml",
      "ghostty",
      "iterm2.itermcolors",
      "kitty.conf",
      "wezterm.toml",
      "windows-terminal.json",
    ])
      assert.ok(
        existsSync(join("..", "terminal", family, slug, file)),
        "Missing terminal/" + family + "/" + slug + "/" + file,
      );
}
const linkedTerminalSlugs = [
  ...read("terminal-themes/index.html").matchAll(
    /href="\/themes\/([^/]+)\/\?preview=terminal"/g,
  ),
].map((m) => m[1]);
assert.deepEqual(
  new Set(linkedTerminalSlugs),
  new Set(catalog.filter((t) => t.terminal).map((t) => t.slug)),
);
// Deployment: static assets only, so every request stays free and unlimited.
const wrangler = JSON.parse(
  readFileSync("wrangler.jsonc", "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/,(\s*[}\]])/g, "$1"),
);
assert.equal(
  wrangler.main,
  undefined,
  "A Worker script makes requests billable",
);
assert.equal(wrangler.assets?.directory, "./dist", "Assets must be the build");
assert.ok(!wrangler.assets.run_worker_first, "run_worker_first is billable");
assert.ok(!wrangler.cache?.enabled, "Workers Caching is billable");
assert.equal(
  wrangler.assets.not_found_handling,
  "404-page",
  "Unknown URLs must return the 404 page",
);
assert.ok(existsSync(join("dist", "404.html")), "Missing 404 page");
assert.deepEqual(
  wrangler.routes,
  [{ pattern: new URL(productionOrigin).host, custom_domain: true }],
  "The custom domain must match the production origin",
);
assert.equal(wrangler.workers_dev, false, "Serve production on one host only");
assert.ok(
  wrangler.previews,
  "Pull request preview builds need a previews block",
);
assert.match(
  read("_headers"),
  /^\/_astro\/\*\r?\n\s+Cache-Control: public, max-age=31536000, immutable/m,
  "Missing long-lived caching for hashed assets",
);
// Security: every page carries a script policy, and no page may be framed.
for (const page of ["index.html", "404.html", "install/index.html"]) {
  const policy = read(page).match(
    /<meta http-equiv="content-security-policy" content="([^"]+)"/i,
  )?.[1];
  assert.ok(policy, "Missing content security policy on " + page);
  const scriptPolicy = policy.match(/script-src ([^;]+)/)?.[1] ?? "";
  assert.ok(
    scriptPolicy.includes("'sha256-") &&
      !scriptPolicy.includes("'unsafe-inline'") &&
      !scriptPolicy.includes("'unsafe-eval'"),
    "Scripts must be allowed by hash only on " + page,
  );
}
assert.match(
  read("_headers"),
  /^\/\*\r?\n(?:\s+.*\r?\n)*\s+Content-Security-Policy: frame-ancestors 'none'/m,
  "Pages must refuse to be framed",
);
const files = readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
}).filter((entry) => entry.isFile()).length;
assert.ok(files <= 20000, "Workers Free static asset file limit exceeded");
console.log(
  `Verified ${catalog.length} themes, ${listings.length} creator themes, ${pages.size} reachable pages, and ${files} published files.`,
);
