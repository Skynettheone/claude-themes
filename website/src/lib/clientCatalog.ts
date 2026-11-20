import type { Theme } from "@/lib/model";
let request: Promise<Theme[]> | undefined;
export function loadCatalog() {
  return (request ??= fetch("/catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load themes");
      return response.json() as Promise<Theme[]>;
    })
    .catch((error) => {
      request = undefined;
      throw error;
    }));
}
