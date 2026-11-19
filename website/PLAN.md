# Claude Themes website plan

Build the public library with Astro in this repository’s `website/` directory. A visitor should be able to find a palette, see it in a familiar Claude session, copy the correct install command, and share a link that opens directly to that theme. The site should also give people a clear route back to the GitHub project and its contributors.

## The library experience

Open with a medium-size Claude Themes wordmark and a short description, followed by six featured themes in an Embla carousel. Show four at desktop widths, two at tablet widths, and one with a glimpse of the next on phones. The named specimens link to their theme pages. Users can swipe or use previous and next buttons. The carousel respects reduced motion and stops at both ends.

### Browsing and search

Use **Themes** in navigation and **All themes** above the catalog. A sliding Desktop / Terminal control changes the featured previews and gallery thumbnails together. Carry that choice into the detail page and its activation instructions. For a desktop-only theme such as GitHub Auto, use its desktop image and label the fallback. Keep previews visible in place as people browse. Gallery is the initial view, with an optional compact list for quick lookup. Use 24 themes per page.

Search, family, and appearance share one horizontal toolbar. On phones the search occupies the first row and filters sit beneath. Global quick search opens with Ctrl+K or Command+K and from the header on touch devices. It searches the full collection from any theme page. Arrow keys choose a result, Enter opens it, and Escape dismisses the dialog. The show-all action carries the query into the gallery. Restore the originating filters and page on return.

### The theme page

Lead with the theme’s own name, family, appearance and supported platforms. Show the real desktop or terminal preview alongside a selectable install command and the activation step for the selected platform. Put the theme folder, upstream credits and family variants within reach. Show the desktop preview only for GitHub Auto. Handle terminal downloads when present. A shared or indexed URL must open this page directly.

### Visual references and decisions

Use shadcn.io as the primary reference for both the page composition and theme cards. Use TuffUI for secondary actions and quick search. The project's signature is the warm Claude palette, the Lora wordmark, and the same Claude session rendered in each theme. The featured strip uses Embla Carousel. [shadcn Carousel](https://ui.shadcn.com/docs/components/carousel)

| Surface reviewed | Observation | Application to Claude Themes |
| --- | --- | --- |
| shadcn.io homepage and mobile hero | The heading and two actions share a centered axis. Fine outer rails meet horizontal sections at small cross marks. The rails stay visible on phones. | Center the short masthead and use a nine-pixel cross at each end of the featured and catalog seams. Leave the outer margins plain. [shadcn.io](https://www.shadcn.io/) |
| shadcn.io Claude preset | The detail page moves from identity to an in-context example, installation and palette. The preset specifies warm taupe surfaces, orange accent, Lora headings, DM Sans text and rounded controls. | Keep the specimens and platform switch above the catalog. On the theme page frame the preview, put the install command within reach, and show palette and platform information separately. [Claude preset](https://www.shadcn.io/theme/claude) |
| TuffUI homepage and catalog | Search has a persistent shortcut in the header. The mobile header uses a search icon. Recessed, rounded previews occupy most of each card, followed by a short caption. The collection count sits near the section heading. | Pair Explore themes with Star us on GitHub in the hero. Keep Add a theme in the header. Place the count beside All themes and keep filters in one horizontal toolbar. On phones, keep search reachable in the header and let filters wrap. [TuffUI](https://tuffui.com/) |
| TuffUI Model Picker and search dialog | The example is grouped with its controls. Search puts the text field above a scrollable list with one highlighted result and an Escape control. | Use one sliding Desktop / Terminal choice. In quick search show each theme's actual background and accent as a miniature swatch beside its name. Preserve arrow-key selection, Enter, Escape, and focus restoration. [Model Picker](https://tuffui.com/components/model-picker) |

Use the supplied shadcn reference for the outer grid. Adjacent cells share one-pixel rules. Inside the featured cell, keep the original pastel or dark mat with the serif theme name, appearance label, and angled Claude screenshot. Show the title once, inside the artwork. Gallery cells retain their upright Claude screenshots, theme names, appearance labels, and palette ribbons. Switching platforms changes the screenshot in both layouts. The detail page carries the full repository previews. Use 10px corners for fields, and pill shapes for actions and segmented switches. The card spacing and search highlighting work in both site appearances. Decorative cross marks stay on section boundaries and outside the keyboard focus order. Align the detail preview and installation panel to the same rails, and end each page with the project, credits and contribution link.

### Visual system and accessibility

Use Lora for the name and section headings, DM Sans for controls and descriptions, and system monospace for the repository path, counts and commands. Use the Claude preset’s taupe, paper and clay colors in both appearances. Keep controls legible, links recognizable, and focus visible. Read theme names on keyboard selection and show palette relationships in text on the detail page. Honor reduced-motion preferences on the featured specimens. Keep the existing mascot in the masthead and favicon and verify its asset provenance for publication.

The Astro site generates regular HTML pages and paginated links. Render the specimens, gallery links, and pagination in HTML. Load thumbnail images below the fold on demand.

## Routes and discovery

| Route | Purpose |
| --- | --- |
| `/` | Featured specimens and first page of the theme gallery |
| `/themes/page/2/` and onward | Crawlable catalog pages with ordinary previous, next, and theme links |
| `/themes/<plugin-slug>/` | Permanent page for each installable theme, e.g. `/themes/catppuccin-mocha/` |
| `/families/` and `/families/<family>/` | Family index and paginated listings of related themes |
| `/install/` | Quick start, desktop and terminal activation, switching, removal, and the all-terminal-themes bundle |
| `/contribute/` | Short guide linking to the existing contribution instructions and GitHub issue or PR flow |

Give each indexable page a distinct title, heading, description, and absolute canonical URL. Page two and onward should each use their own canonical. Keep transient picker states, internal search results, and arbitrary filter combinations out of the sitemap. Include theme and family pages in the sitemap, use linked breadcrumbs, and add meaningful preview alt text. Share links should point to the permanent theme page and show its name and a raster preview in social cards. After the production domain is set, submit the sitemap to Google Search Console and check representative theme and family URLs. [Google’s pagination guidance](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)

## Implementation and publishing

| Part | Decision |
| --- | --- |
| Site | Astro static output, TypeScript, Tailwind CSS, and shared preset variables |
| Component library | Use the Base UI variant of shadcn/ui with the Astro React integration. Use Carousel for featured navigation, Dialog and a combobox for quick search, and a native radio group for the platform switch. Give interactive components the preset tokens and hydrate the relevant islands. [shadcn/ui for Astro](https://ui.shadcn.com/docs/installation/astro) / [Base UI components](https://base-ui.com/react/components/dialog) |
| Icons | Use individually imported Lucide icons via `@lucide/astro` in static templates. Use the matching Lucide React package within interactive islands. Use Search, SlidersHorizontal, Monitor, Terminal, Copy, Check and ExternalLink with accessible names or adjacent text. Reserve the mascot for the project identity. [Lucide for Astro](https://lucide.dev/guide/astro/getting-started) |
| Interaction | Keep the specimen previews, gallery links and commands in the HTML. Simple browser scripts handle palette selection, preview switching and copy feedback. Quick search returns focus to its trigger after dismissal. |
| Search | Pagefind indexes built theme pages, using name, family, appearance and platform metadata. Load search on demand. [Pagefind](https://pagefind.app/) |
| Hosting | Cloudflare Pages Free with Git integration. Run the website package build from a full repo checkout and publish `website/dist/`. Watch both website and catalog inputs. [Pages Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/) / [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) |
| Package organization | Keep site dependencies and lockfile under `website/`, with pages, components, layouts, styles and catalog-loading code under `website/src/`. Keep theme tooling in its current location. |

**One repository, one catalog.** At build time, enumerate marketplace entries sourced from `./themes/`. Use the plugin name as the stable slug and the source directory to resolve family, manifest, and local theme files. Enrich entries with display names, terminal palette data, curated catalog metadata and attribution where available. Resolve previews from `previews/` and terminal downloads from `terminal/`. Use the existing contribution and generation workflow for new themes. Derive palette ribbons from the theme colors.

**Concrete edge cases.** The marketplace currently has 909 entries. The `terminal-themes` pack belongs in the install guide and is excluded from the 908-theme count. There are 1,815 preview SVGs. GitHub Auto has a desktop preview and follows system appearance on desktop and mobile. Only display platform controls and downloads that the theme supports. Validate missing assets against declared support so an accidentally omitted terminal preview is still caught.

**Publication flow.** A contributor opens a PR using the existing repo workflow. CI validates the theme and builds the complete site, checking slugs, assets, commands, attribution references and internal links. Reviewers can use a preview deployment when available. A merge to `main` triggers Cloudflare to build the same revision, generate static pages, build the search index, and publish the result. Read files from the checked-out commit so pages, previews, downloads and counts always agree. The browser can browse and install from the published catalog without a live GitHub API request.

**Speed and growth.** Render the initial heading, catalog links and install command in HTML on their respective pages. Reserve image dimensions and keep full-resolution screenshots on theme pages. Load the search index on demand. Publish only assets the site serves. Count final output files, including search chunks and social images, against the Cloudflare Free plan’s 20,000-file limit. Link to version-pinned GitHub files for terminal downloads to keep deployed asset growth predictable. [Astro islands](https://docs.astro.build/en/concepts/islands/) / [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)

## Delivery and launch checks

1. **Catalog and theme pages.** Build the catalog loader, validate all entries, then implement Catppuccin Mocha and GitHub Auto end to end. Generate the rest from the same template. Compare example install commands, credits and supported platforms against the repository.
2. **Gallery and navigation.** Build the featured specimens, gallery, compact list, filter toolbar, quick search dialog, and paginated listings, family pages, Pagefind search and install guide. Verify a visitor can find a theme by name or browsing, inspect it, copy its command, and return to their place.
3. **SEO and release.** Build the sitemap and social previews. Crawl the static output with JavaScript disabled to verify every individual theme is reachable. Check mobile layout, keyboard navigation, unique page titles, canonical URLs, actual deployment size, and preview loading on a throttled mobile connection. Keep preview deployments out of search results.
4. **GitHub launch.** Verify a sample theme change updates the page, index, and relevant listings in a preview build. Once the live URL is confirmed, link the site from the repository About field and README, and link every theme page back to its exact source directory. Track search impressions, clicks to theme pages, and GitHub referral traffic as the catalog grows.
