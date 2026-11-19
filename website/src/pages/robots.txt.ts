import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    "User-agent: *\n" +
      (process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main"
        ? "Disallow: /"
        : "Allow: /") +
      "\nSitemap: " +
      new URL("/sitemap-index.xml", site) +
      "\n",
  );
