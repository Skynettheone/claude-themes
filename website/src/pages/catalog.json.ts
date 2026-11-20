import type { APIRoute } from "astro";
import { themes } from "@/lib/catalog";

/** The gallery and quick search load this list on demand; descriptions stay out to keep it small. */
export const GET: APIRoute = () =>
  Response.json(themes.map(({ description, ...card }) => card));
