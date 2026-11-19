# Claude Themes website

The Astro site builds from the marketplace, theme palettes, preview SVGs, and attribution files in the parent checkout. Install Node 24 and run these commands from `website/`.

```sh
npm ci
npm run dev
```

For a release build, run `npm run check`, `npm run build`, and `npm run verify`. Run `npm run preview` to try the built site with its Pagefind index. Development search uses the catalog directly.

## Cloudflare Pages

Connect this repository in Cloudflare Pages, use `main` as the production branch, set the root directory to `website`, the build command to `npm run build`, and the output directory to `dist`. Set `NODE_VERSION` to `24`. Add `claude-themes.skynettheone.me` as the Pages custom domain and complete DNS setup. The canonical origin lives in `site.mjs`. Leave build watch paths at their default so changes to themes outside the website directory also trigger builds.

A merge updates the catalog on the next Pages build. The static site serves search and previews locally. Theme installation, source links, and terminal downloads point back to GitHub. Use the production origin for canonical URLs and the sitemap. Branch previews declare themselves non-indexable.

## Search launch

After the custom domain serves HTTPS, check the homepage, `/terminal-themes/`, and one individual theme. An unknown URL should return HTTP 404. Confirm that production serves the canonical domain, permits crawlers in `/robots.txt`, and serves the HTML without a bot challenge. Link the live site in the repository's About field and README.

Verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://claude-themes.skynettheone.me/sitemap-index.xml` to both. In Search Console, inspect the homepage, terminal collection, and a theme page to confirm Google's chosen canonical. Track impressions, clicks, and position for “Claude themes”, “Claude terminal themes”, and palette-specific queries. Review Bing AI Performance for cited pages and grounding queries. Compare successive 28-day windows after indexing.
