import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute, GetStaticPaths } from "astro";
import { themes, root } from "@/lib/catalog";
import { platformsOf } from "@/lib/model";

export const getStaticPaths = (() =>
  themes.flatMap((theme) =>
    platformsOf(theme).map((platform) => ({
      params: { family: theme.family, file: theme.slug + "-" + platform },
    })),
  )) satisfies GetStaticPaths;
export const GET: APIRoute = async ({ params }) =>
  new Response(
    await readFile(
      join(root, "previews", params.family!, params.file! + ".svg"),
    ),
    { headers: { "Content-Type": "image/svg+xml" } },
  );
