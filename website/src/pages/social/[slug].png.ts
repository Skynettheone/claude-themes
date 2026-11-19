import sharp from "sharp";
import { join } from "node:path";
import type { APIRoute } from "astro";
import { themes, root } from "../../lib/catalog";
export function getStaticPaths() {
  return themes.map((theme) => ({
    params: { slug: theme.slug },
    props: { family: theme.family },
  }));
}
export const GET: APIRoute = async ({ params, props }) => {
  const path = join(
    root,
    "previews",
    props.family,
    params.slug + "-desktop.svg",
  );
  const png = await sharp(path)
    .resize(960, 600, { fit: "contain", background: "#24221f" })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
