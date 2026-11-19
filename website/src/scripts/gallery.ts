import { loadCatalog } from "../lib/clientCatalog";
import {
  fold,
  listingPath,
  pageSize,
  previewPath,
  themePath,
  type Theme,
} from "../lib/model";

const archive = document.querySelector<HTMLElement>("#archive")!;
const rows = document.querySelector<HTMLElement>("#rows")!;
const template = rows
  .querySelector<HTMLAnchorElement>(".row")!
  .cloneNode(true) as HTMLAnchorElement;
const query = document.querySelector<HTMLInputElement>("#query")!;
const mode = document.querySelector<HTMLSelectElement>("#mode")!;
const family = document.querySelector<HTMLSelectElement>("#family");
const scope = archive.dataset.family;
const params = new URLSearchParams(location.search);
query.value = params.get("q") || "";
mode.value = params.get("mode") || "";
if (family) family.value = params.get("family") || "";
let page = Math.max(
  1,
  Number.parseInt(params.get("p") || archive.dataset.page!, 10) || 1,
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
  const ribbon = link.querySelector(".ribbon")!;
  ribbon.replaceChildren(
    ...theme.colors.map((color) => {
      const band = document.createElement("i");
      band.style.background = color;
      return band;
    }),
  );
  return link;
}
function urlFor(number: number) {
  const filters = new URLSearchParams();
  if (query.value.trim()) filters.set("q", query.value.trim());
  if (family?.value) filters.set("family", family.value);
  if (mode.value) filters.set("mode", mode.value);
  if (!filters.size) return listingPath(number, scope) + "#archive";
  if (number > 1) filters.set("p", String(number));
  return listingPath(1, scope) + "?" + filters + "#archive";
}
async function render() {
  const id = ++revision;
  let all: Theme[];
  try {
    all = await loadCatalog();
  } catch {
    document.querySelector("#results")!.textContent =
      "Search unavailable. Try again.";
    return;
  }
  if (id !== revision) return;
  const term = fold(query.value);
  const visible = all.filter(
    (theme) =>
      (!scope || theme.family === scope) &&
      (!mode.value || theme.mode === mode.value) &&
      (!family?.value || family.value === theme.family) &&
      fold(theme.name + " " + theme.slug + " " + theme.familyName).includes(
        term,
      ),
  );
  const total = Math.ceil(visible.length / pageSize);
  page = Math.min(page, Math.max(1, total));
  rows.replaceChildren(
    ...visible.slice((page - 1) * pageSize, page * pageSize).map(card),
  );
  document.querySelector("#results")!.textContent =
    visible.length + (visible.length === 1 ? " theme" : " themes");
  document.querySelector<HTMLElement>("#empty")!.hidden = !!visible.length;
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
function resetPage() {
  page = 1;
  void render();
}
query.oninput = mode.onchange = resetPage;
if (family) family.onchange = resetPage;
document.querySelector<HTMLButtonElement>("#clear")!.onclick = () => {
  query.value = mode.value = "";
  if (family) family.value = "";
  resetPage();
  query.focus();
};
function view(compact: boolean) {
  rows.classList.toggle("compact", compact);
  document
    .querySelector("#gallery-view")!
    .setAttribute("aria-pressed", String(!compact));
  document
    .querySelector("#list-view")!
    .setAttribute("aria-pressed", String(compact));
}
for (const key of ["gallery", "list"]) {
  document.querySelector<HTMLButtonElement>("#" + key + "-view")!.onclick =
    () => {
      sessionStorage.setItem("layout", key);
      view(key === "list");
    };
}
view(sessionStorage.getItem("layout") === "list");
if (query.value || family?.value || mode.value) void render();
