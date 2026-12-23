import type { APIRoute } from "astro";
import { creators, creatorPath, listingPath, listings } from "@/lib/creators";

/** Quick search loads this list on demand, next to catalog.json. */
export const GET: APIRoute = () =>
  Response.json({
    themes: listings.map((l) => ({
      name: l.name,
      by: l.creator.name,
      path: listingPath(l),
      terms: [l.login, l.collection, ...l.moods].filter(Boolean).join(" "),
    })),
    creators: creators.map((c) => ({
      name: c.name,
      path: creatorPath(c.login),
      count: c.listings.length,
    })),
  });
