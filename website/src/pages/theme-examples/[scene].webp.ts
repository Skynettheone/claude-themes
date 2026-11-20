import sharp from "sharp";
import { resolve } from "node:path";
import type { APIRoute, GetStaticPaths } from "astro";
import { root } from "@/lib/catalog";
import { scenes } from "@/data/theme-examples";
// A still of each theme-examples scene, so the guide shows light images and animates a
// scene only when someone hovers over it or presses play.
const width = 640;
const height = 400;
export const getStaticPaths = (() =>
  scenes.map((scene) => ({
    params: { scene: scene.id },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute = async ({ params }) => {
  const svg = resolve(
    root,
    "website/public/theme-examples",
    params.scene + ".svg",
  );
  // The scenes are 1600 wide at 72 dpi; drawing them at the still's width keeps them sharp.
  const image = await sharp(svg, { density: (72 * width) / 1600 })
    .resize(width, height, { fit: "cover" })
    .webp({ quality: 78 })
    .toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/webp" },
  });
};
