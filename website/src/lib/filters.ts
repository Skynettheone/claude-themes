// Gallery filter state, shared by the GalleryFilters island and scripts/gallery.ts.
export interface Filters {
  q: string;
  family: string;
  mode: string;
  sort: string;
}
export const noFilters: Filters = {
  q: "",
  family: "all",
  mode: "all",
  sort: "popular",
};

/** Filters carried by a shared or reloaded URL. */
export function filtersFromUrl(): Filters {
  const params = new URLSearchParams(location.search);
  return {
    q: params.get("q") ?? "",
    family: params.get("family") || "all",
    mode: params.get("mode") || "all",
    sort: params.get("sort") === "name" ? "name" : "popular",
  };
}
