import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { listings, readPicture, type Listing } from "@/lib/creators";

// Creators' pictures, served from this site because its policy allows no others. public/_headers
// stops anything here from running a script.
type Props = { listing: Listing; kind: "still" | "small" | "tiny" | "motion" };
export const getStaticPaths = (() =>
  listings.flatMap((listing) => {
    const route = (end: string, kind: Props["kind"]) => ({
      params: { login: listing.login, file: listing.slug + end },
      props: { listing, kind },
    });
    return [
      ...(listing.hasStill
        ? [
            route(".webp", "still"),
            route(".small.webp", "small"),
            route(".tiny.webp", "tiny"),
          ]
        : []),
      ...(listing.hasMotion ? [route(".svg", "motion")] : []),
    ];
  })) satisfies GetStaticPaths;
export const GET: APIRoute<Props> = async ({ props: { listing, kind } }) => {
  if (kind === "motion")
    return new Response(new Uint8Array(readPicture(listing, "preview.svg")), {
      headers: { "Content-Type": "image/svg+xml" },
    });
  const still = readPicture(listing, "preview.webp");
  const image =
    kind === "still"
      ? still
      : await (
          kind === "small"
            ? sharp(still).resize(640, 400).webp({ quality: 78 })
            : sharp(still).resize(480, 300).webp({ quality: 70 })
        ).toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/webp" },
  });
};
