// Filters on /creators/. Every card is already on the page, so this only hides and shows them,
// and keeps the choice in the address so a view can be shared.
import { fold } from "@/lib/model";

const gallery = document.querySelector<HTMLElement>("#creators-gallery")!;
const cards = [...gallery.querySelectorAll<HTMLElement>("[data-card]")];
const groups = [...gallery.querySelectorAll<HTMLElement>("[data-filter]")];
const search = gallery.querySelector<HTMLInputElement>("input")!;
const count = gallery.querySelector<HTMLElement>("#creator-count")!;
const empty = gallery.querySelector<HTMLElement>("#creator-empty")!;

const buttonsOf = (group: Element) => [...group.querySelectorAll("button")];
function choose(group: HTMLElement, value: string) {
  const buttons = buttonsOf(group);
  const chosen = buttons.find((b) => b.value === value) ?? buttons[0];
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === chosen));
}
const chosenIn = (group: HTMLElement) =>
  buttonsOf(group).find((b) => b.getAttribute("aria-pressed") === "true")!
    .value;

const matches: Record<string, (card: HTMLElement, value: string) => boolean> = {
  mood: (card, value) => card.dataset.moods!.split(" ").includes(value),
  look: (card, value) =>
    card.dataset.look === value || card.dataset.look === "both",
  motion: (card, value) => card.dataset.motion === value,
  runs: (card, value) => card.dataset.runs!.split(" ").includes(value),
};
function apply() {
  const terms = fold(search.value).split(/\s+/).filter(Boolean);
  const active = groups
    .map((group) => [group.dataset.filter!, chosenIn(group)] as const)
    .filter(([, value]) => value);
  let shown = 0;
  for (const card of cards) {
    const words = fold(card.dataset.words!);
    const visible =
      terms.every((term) => words.includes(term)) &&
      active.every(([key, value]) => matches[key](card, value));
    card.hidden = !visible;
    if (visible) shown++;
  }
  count.textContent = shown + (shown === 1 ? " theme" : " themes");
  empty.hidden = shown > 0;
  const params = new URLSearchParams(active.map(([k, v]) => [k, v]));
  if (search.value.trim()) params.set("q", search.value.trim());
  history.replaceState(
    history.state,
    "",
    location.pathname + (params.size ? "?" + params : "") + location.hash,
  );
}
function load() {
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") ?? "";
  for (const group of groups)
    choose(group, params.get(group.dataset.filter!) ?? "");
  apply();
}
for (const group of groups)
  group.addEventListener("click", (event) => {
    const button = (event.target as Element).closest("button");
    if (!button) return;
    choose(group, button.value);
    apply();
  });
search.addEventListener("input", apply);
gallery.querySelector("#creator-clear")!.addEventListener("click", () => {
  search.value = "";
  for (const group of groups) choose(group, "");
  apply();
  search.focus();
});
load();
