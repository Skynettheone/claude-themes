// Does the main things a visitor does, in real browsers, on the built site:
//   npm run build && node scripts/browser.mjs [chromium] [firefox] [webkit]
// Playwright isn't a dependency of the site. .github/workflows/browsers.yml installs it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
const playwright = createRequire(import.meta.url)("playwright");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".json": "application/json",
  ".woff2": "font/woff2",
};
const server = createServer(async (request, response) => {
  let path = normalize(new URL(request.url, "http://localhost").pathname);
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join("dist", path));
    response.writeHead(200, {
      "Content-Type": types[extname(path)] ?? "application/octet-stream",
      // As in public/_headers.
      ...(path.startsWith("/creator-media/") && {
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      }),
    });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const site = `http://127.0.0.1:${server.address().port}`;

/** Waits until the picture shown is a moving or a still one, and that it really loaded. */
const shows = (page, selector, ending) =>
  page.waitForFunction(
    ([selector, ending]) => {
      const image = document.querySelector(selector);
      return image?.currentSrc.endsWith(ending) && image.complete;
    },
    [selector, ending],
  );
const card = ".creator-card:has(.play)";

const tasks = {
  "the homepage scene plays, pauses and switches": async (page) => {
    await page.goto(site);
    await shows(page, "#stage .shot img", ".svg");
    await page.click("#stage [data-toggle]");
    await shows(page, "#stage .shot img", ".webp");
    await page.click("#stage [data-pick]:nth-child(2)");
    const name = await page
      .locator("#stage [data-pick]:nth-child(2)")
      .getAttribute("data-name");
    await page.waitForFunction(
      (name) => document.querySelector("#stage .shot img").alt.startsWith(name),
      name,
    );
    assert.equal(
      await page.textContent("#stage strong[data-name]"),
      name,
      "The scene's name",
    );
  },
  "a card plays and stops with its button": async (page) => {
    await page.goto(site + "/creators/");
    const button = page.locator(card + " .play").first();
    await button.click();
    await shows(page, card + " img", ".svg");
    assert.match(await button.textContent(), /Pause/);
    await button.click();
    await shows(page, card + " img", ".webp");
  },
  "filters narrow the gallery and come back with Back": async (page) => {
    await page.goto(site + "/creators/");
    const all = await page.locator("[data-card]:visible").count();
    await page.click('[data-filter="mood"] button[value="space"]');
    const some = await page.locator("[data-card]:visible").count();
    assert.ok(some > 0 && some < all, `${some} of ${all} shown`);
    await page.locator("[data-card]:visible .creator-theme").first().click();
    await page.waitForURL(/\/creators\/[^/]+\/[^/]+\/$/);
    await page.goBack();
    await page.waitForURL(/mood=space/);
    assert.equal(await page.locator("[data-card]:visible").count(), some);
  },
  "a theme page plays its scene and shows how to get it": async (page) => {
    await page.goto(site + "/creators/");
    await page.goto(
      site +
        (await page
          .locator(card + " .creator-theme")
          .first()
          .getAttribute("href")),
    );
    await shows(page, "[data-shot] .shot img", ".svg");
    await page.click("[data-pause]");
    await shows(page, "[data-shot] .shot img", ".webp");
    assert.ok(await page.isVisible("#get"));
    assert.ok(await page.isVisible("#access"));
  },
  "search finds a creator's theme": async (page) => {
    await page.goto(site + "/creators/");
    const name = (
      await page.locator(".creator-theme").first().textContent()
    ).trim();
    await page.waitForFunction(
      () => !document.querySelector("astro-island[ssr]"),
    );
    await page.locator(".quick-trigger:visible").first().click();
    await page
      .getByPlaceholder("Search themes, creators and pages…")
      .fill(name);
    await page
      .locator("[role=dialog] [cmdk-item]", { hasText: name })
      .first()
      .waitFor();
  },
  "no page scrolls sideways": async (page) => {
    for (const path of ["/", "/creators/", "/contribute/", "/install/"]) {
      await page.goto(site + path);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert.ok(extra <= 0, `${path} is ${extra}px too wide`);
    }
  },
};
const sizes = {
  computer: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true },
};

const chosen = process.argv.slice(2);
let failed = 0;
for (const name of chosen.length ? chosen : ["chromium", "firefox", "webkit"]) {
  const browser = await playwright[name].launch();
  for (const [size, options] of Object.entries(sizes))
    for (const [task, run] of Object.entries(tasks)) {
      const context = await browser.newContext(options);
      context.setDefaultTimeout(10_000);
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      try {
        await run(page);
        assert.deepEqual(errors, []);
        console.log(`✓ ${name}, ${size}: ${task}`);
      } catch (error) {
        failed++;
        console.log(`✗ ${name}, ${size}: ${task}\n    ${error.message}`);
      }
      await context.close();
    }
  await browser.close();
}
server.close();
console.log(failed ? `${failed} failed.` : "Everything works.");
process.exitCode = failed ? 1 : 0;
