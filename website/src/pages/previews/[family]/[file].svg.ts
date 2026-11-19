import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { themes, root } from "../../../lib/catalog";

export function getStaticPaths() {
  return themes.flatMap((theme) =>
    (theme.terminal ? ["desktop", "terminal"] : ["desktop"]).map(
      (platform) => ({
        params: { family: theme.family, file: theme.slug + "-" + platform },
      }),
    ),
  );
}
export const GET: APIRoute = async ({ params }) =>
  new Response(
    await readFile(
      join(root, "previews", params.family!, params.file! + ".svg"),
    ),
    { headers: { "Content-Type": "image/svg+xml" } },
  );
