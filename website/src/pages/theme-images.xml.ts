import type { APIRoute } from "astro";
import { themes } from "@/lib/catalog";
import { platformsOf, previewPath, themePath } from "@/lib/model";

export const GET: APIRoute = ({ site }) => {
  // Slugs are validated in lib/catalog.ts, so they need no XML escaping here.
  const urls = themes.map((theme) => {
    const images = platformsOf(theme).map(
      (platform) =>
        `<image:image><image:loc>${new URL(previewPath(theme, platform), site)}</image:loc></image:image>`,
    );
    return `<url><loc>${new URL(themePath(theme.slug), site)}</loc>${images.join("")}</url>`;
  });
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
    urls.join("\n") +
    "</urlset>";
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
