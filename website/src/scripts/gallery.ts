import { loadCatalog } from "@/lib/clientCatalog";
import {
  fold,
  listingPath,
  pageSize,
  previewPath,
  themePath,
  type Theme,
} from "@/lib/model";
import { filtersFromUrl, noFilters, type Filters } from "@/lib/filters";

// Client-side filtering for the gallery. The server renders the unfiltered page; this takes
// over once a search, filter or sort is set (see GalleryFilters).
const archive = document.querySelector<HTMLElement>("#archive")!;
const rows = document.querySelector<HTMLElement>("#rows")!;
const template = rows
  .querySelector<HTMLAnchorElement>(".row")!
  .cloneNode(true) as HTMLAnchorElement;
const scope = archive.dataset.family;
let filters: Filters = filtersFromUrl();
let page = Math.max(
  1,
  Number.parseInt(
    new URLSearchParams(location.search).get("p") || archive.dataset.page!,
    10,
  ) || 1,
);
let revision = 0;

function card(theme: Theme) {
  const link = template.cloneNode(true) as HTMLAnchorElement;
  link.href = themePath(theme.slug);
  const name = link.querySelector("strong")!;
  name.textContent = name.title = theme.name;
  const badge = link.querySelector<HTMLElement>(".mode")!;
  badge.toggleAttribute("data-desktop-only", !theme.terminal);
  badge.firstElementChild!.textContent = theme.mode;
  const img = link.querySelector("img")!;
  img.dataset.desktop = previewPath(theme);
  if (theme.terminal) img.dataset.terminal = previewPath(theme, "terminal");
  else delete img.dataset.terminal;
  img.src =
    (document.documentElement.dataset.platform === "terminal" &&
      img.dataset.terminal) ||
    img.dataset.desktop;
  link.querySelector(".ribbon")!.replaceChildren(
    ...theme.colors.map((color) => {
      const band = document.createElement("i");
      band.style.background = color;
      return band;
    }),
  );
  return link;
}

function urlFor(number: number) {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.family !== "all" && !scope) params.set("family", filters.family);
  if (filters.mode !== "all") params.set("mode", filters.mode);
  if (filters.sort === "name") params.set("sort", "name");
  if (!params.size) return listingPath(number, scope) + "#archive";
  if (number > 1) params.set("p", String(number));
  return listingPath(1, scope) + "?" + params + "#archive";
}

async function render() {
  const id = ++revision;
  const results = document.querySelector("#results")!;
  let all: Theme[];
  try {
    all = await loadCatalog();
  } catch {
    results.textContent = "Search unavailable";
    return;
  }
  if (id !== revision) return;
  const term = fold(filters.q);
  const visible = all.filter(
    (theme) =>
      (!scope || theme.family === scope) &&
      (filters.mode === "all" || theme.mode === filters.mode) &&
      (scope || filters.family === "all" || filters.family === theme.family) &&
      fold(theme.name + " " + theme.slug + " " + theme.familyName).includes(
        term,
      ),
  );
  // The catalog is already in recommended order.
  if (filters.sort === "name")
    visible.sort(
      (a, b) =>
        a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug),
    );
  const total = Math.ceil(visible.length / pageSize);
  page = Math.min(page, Math.max(1, total));
  rows.replaceChildren(
    ...visible.slice((page - 1) * pageSize, page * pageSize).map(card),
  );
  results.textContent =
    visible.length + (visible.length === 1 ? " theme" : " themes");
  document.querySelector<HTMLElement>("#empty")!.hidden = !!visible.length;
  document.querySelector<HTMLElement>("#pager")!.hidden = total <= 1;
  document.querySelector("#page")!.textContent = total
    ? "Page " + page + " of " + total
    : "";
  for (const [key, target] of [
    ["prev", page - 1],
    ["next", page + 1],
  ] as const) {
    const link = document.querySelector<HTMLAnchorElement>("#" + key)!;
    const enabled = target >= 1 && target <= total;
    if (enabled) link.href = urlFor(target);
    else link.removeAttribute("href");
    link.setAttribute("aria-disabled", String(!enabled));
  }
  history.replaceState(null, "", urlFor(page));
}

window.addEventListener("gallery:filters", (event) => {
  filters = (event as CustomEvent<Filters>).detail;
  page = 1;
  void render();
});
document.querySelector<HTMLButtonElement>("#clear")!.onclick = () => {
  filters = noFilters;
  page = 1;
  window.dispatchEvent(new Event("gallery:reset"));
  void render();
  document.querySelector<HTMLInputElement>("#query")?.focus();
};
if (
  filters.q ||
  filters.family !== "all" ||
  filters.mode !== "all" ||
  filters.sort !== "popular"
)
  void render();
