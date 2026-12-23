// Tells search engines which pages changed, through IndexNow (https://www.indexnow.org).
// Bing uses it, and several AI assistants search with Bing. Google doesn't take part; it
// reads the sitemap. .github/workflows/index-now.yml runs this after a launch:
//   git diff --name-only <before> <after> | node scripts/index-now.mjs
import { readdirSync, readFileSync } from "node:fs";
import { productionOrigin } from "../site.mjs";

/** Which live pages a set of changed files affects. */
export function changedPages(files, pages) {
  const wanted = new Set();
  // The pages that aren't about one theme change with almost any edit to the site.
  const shared = () =>
    pages
      .filter(
        (path) =>
          !/^\/themes\/./.test(path) &&
          !/^\/creators\/[^/]+\/[^/]+\//.test(path) &&
          !/\/page\/\d+\/$/.test(path),
      )
      .forEach((path) => wanted.add(path));
  for (const file of files) {
    const creator = file.match(/^creators\/([^/]+)\/([^/]+)\//);
    const theme = file.match(/^(?:themes|previews)\/([^/]+)\/([^/]+)/);
    if (creator)
      for (const path of [
        "/creators/",
        `/creators/${creator[1]}/`,
        `/creators/${creator[1]}/${creator[2]}/`,
      ])
        wanted.add(path);
    else if (theme) {
      wanted.add(`/families/${theme[1]}/`);
      wanted.add(
        `/themes/${theme[2].replace(/-(desktop|terminal)\.svg$/, "")}/`,
      );
    } else if (/^website\/(src|public)\//.test(file)) shared();
  }
  return pages.filter((path) => wanted.has(path));
}

const locations = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
};

if (import.meta.main) {
  const files = readFileSync(0, "utf8").split("\n").filter(Boolean);
  const sitemaps = await locations(productionOrigin + "/sitemap-index.xml");
  const urls = (await Promise.all(sitemaps.map(locations))).flat();
  const pages = [...new Set(urls.map((url) => new URL(url).pathname))];
  const changed = changedPages(files, pages);
  if (!changed.length) console.log("No pages changed.");
  else {
    // The key proves that whoever sends this can also publish on the site. It isn't secret.
    const key = readdirSync("public")
      .find((file) => /^[\da-f]{32}\.txt$/.test(file))
      .slice(0, 32);
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(productionOrigin).host,
        key,
        keyLocation: `${productionOrigin}/${key}.txt`,
        urlList: changed.map((path) => productionOrigin + path),
      }),
    });
    console.log(`Sent ${changed.length} pages: ${response.status}`);
    if (!response.ok) throw new Error(await response.text());
  }
}
