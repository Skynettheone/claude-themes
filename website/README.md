# Claude Themes website

The Astro site builds from the marketplace, theme palettes, preview SVGs, and attribution files in the parent checkout. Install Node 24 and run these commands from `website/`.

```sh
npm ci
npm run dev
```

For a release build, run `npm run check`, `npm run build`, and `npm run verify`. Run `npm run preview` to try the built site with its Pagefind index. Development search uses the catalog directly.

## Cloudflare Pages

Connect this repository in Cloudflare Pages, use `main` as the production branch, set the root directory to `website`, the build command to `npm run build`, and the output directory to `dist`. Set `NODE_VERSION` to `24` and `SITE_URL` to the public origin. Leave build watch paths at their default so changes to themes outside the website directory also trigger builds.

A merge updates the catalog on the next Pages build. The static site serves search and previews locally. Theme installation, source links, and terminal downloads point back to GitHub. Use the production origin for canonical URLs and the sitemap. Branch previews declare themselves non-indexable.
