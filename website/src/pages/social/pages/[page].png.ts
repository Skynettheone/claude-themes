import type { APIRoute, GetStaticPaths } from "astro";
import { pageCard } from "@/lib/og";
import { readPicture, stage } from "@/lib/creators";
import { socialPages } from "@/lib/seo";
export const getStaticPaths = (() =>
  Object.entries(socialPages).map(([page, card]) => ({
    params: { page },
    props: { card },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute = ({ params, props }) =>
  pageCard({
    ...props.card,
    picture:
      ["creators", "animated"].includes(params.page!) && stage.length
        ? readPicture(stage[0].listing, "preview.webp")
        : undefined,
  });
