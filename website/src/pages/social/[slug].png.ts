import type { APIRoute, GetStaticPaths } from "astro";
import { themes } from "@/lib/catalog";
import { themeCard } from "@/lib/og";
export const getStaticPaths = (() =>
  themes.map((theme) => ({
    params: { slug: theme.slug },
    props: { theme },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute = ({ props }) => themeCard(props.theme);
