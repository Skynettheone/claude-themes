import type { APIRoute, GetStaticPaths } from "astro";
import { listings, type Listing } from "@/lib/creators";
import { listingCard } from "@/lib/ogCreators";
export const getStaticPaths = (() =>
  listings.map((listing) => ({
    params: { login: listing.login, theme: listing.slug },
    props: { listing },
  }))) satisfies GetStaticPaths;
export const GET: APIRoute<{ listing: Listing }> = ({ props }) =>
  listingCard(props.listing);
