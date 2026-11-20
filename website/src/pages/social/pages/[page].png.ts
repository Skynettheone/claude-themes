import type { APIRoute, GetStaticPaths } from "astro";
import { pageCard } from "@/lib/og";
import { socialPages } from "@/lib/seo";
export const getStaticPaths = (() =>
  Object.entries(socialPages).map(([page, card]) => ({
    params: { page },
    props: { card },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute = ({ props }) => pageCard(props.card);
