// Moves a card's picture while the pointer or the keyboard is on it, or after a tap on its
// play button. With reduced motion on, only the button starts it.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const partsOf = (card: Element) => ({
  image: card.querySelector<HTMLImageElement>("img[data-moving]"),
  button: card.querySelector<HTMLButtonElement>(".play"),
});
const stills = new WeakMap<HTMLImageElement, [string, string]>();
function set(card: Element, moving: boolean) {
  const { image, button } = partsOf(card);
  if (!image || !button) return;
  // The stills come from srcset, which wins over src while it is there.
  if (moving && image.srcset) {
    stills.set(image, [image.src, image.srcset]);
    image.removeAttribute("srcset");
    image.src = image.dataset.moving!;
  } else if (!moving && !image.srcset) {
    [image.src, image.srcset] = stills.get(image)!;
  }
  card.toggleAttribute("data-playing", moving);
}
/** Started with its button, so it keeps moving until the button stops it. */
const isPinned = (card: Element) => card.hasAttribute("data-pinned");

for (const card of document.querySelectorAll("[data-card]")) {
  const { button } = partsOf(card);
  if (!button) continue;
  const follow = (moving: boolean) => {
    if (!isPinned(card) && !(moving && calm.matches)) set(card, moving);
  };
  card.addEventListener("pointerenter", (event) => {
    if ((event as PointerEvent).pointerType === "mouse") follow(true);
  });
  card.addEventListener("pointerleave", (event) => {
    if ((event as PointerEvent).pointerType === "mouse") follow(false);
  });
  card.addEventListener("focusin", (event) => {
    if ((event.target as Element).matches(":focus-visible")) follow(true);
  });
  card.addEventListener("focusout", (event) => {
    if (!card.contains((event as FocusEvent).relatedTarget as Node | null))
      follow(false);
  });
  button.addEventListener("click", () => {
    const pinned = !isPinned(card);
    card.toggleAttribute("data-pinned", pinned);
    button.querySelector("[data-verb]")!.textContent = pinned
      ? "Pause"
      : "Play";
    set(card, pinned);
  });
}
