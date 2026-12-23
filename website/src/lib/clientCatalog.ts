import type { Theme } from "@/lib/model";

export interface CreatorIndex {
  themes: { name: string; by: string; path: string; terms: string }[];
  creators: { name: string; path: string; count: number }[];
}

/** Fetches a list once and shares it; a failed request can be tried again. */
function loader<T>(path: string) {
  let request: Promise<T> | undefined;
  return () =>
    (request ??= fetch(path)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load themes");
        return response.json() as Promise<T>;
      })
      .catch((error) => {
        request = undefined;
        throw error;
      }));
}
export const loadCatalog = loader<Theme[]>("/catalog.json");
export const loadCreators = loader<CreatorIndex>("/creators.json");
