import type { APIRoute, GetStaticPaths } from "astro";
import { families } from "@/lib/catalog";
import { familyCard } from "@/lib/og";
import { familyHeading } from "@/lib/seo";
export const getStaticPaths = (() =>
  families.map((family) => ({
    params: { family: family.id },
    props: { family },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute = ({ props }) =>
  familyCard({ ...props.family, title: familyHeading(props.family) });
