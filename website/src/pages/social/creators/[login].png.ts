import type { APIRoute, GetStaticPaths } from "astro";
import { creators, type Creator } from "@/lib/creators";
import { creatorCard } from "@/lib/ogCreators";
export const getStaticPaths = (() =>
  creators.map((creator) => ({
    params: { login: creator.login },
    props: { creator },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute<{ creator: Creator }> = ({ props }) =>
  creatorCard(props.creator);
