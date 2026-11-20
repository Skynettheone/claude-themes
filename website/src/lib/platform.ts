// Which preview theme images show. Remembered for the visit.
export type Platform = "desktop" | "terminal";

export function initialPlatform(): Platform {
  const requested = new URLSearchParams(location.search).get("preview");
  if (requested === "terminal" || requested === "desktop") return requested;
  try {
    return sessionStorage.getItem("platform") === "terminal"
      ? "terminal"
      : "desktop";
  } catch {
    return "desktop";
  }
}

export function applyPlatform(value: Platform, remember = false) {
  if (remember)
    try {
      sessionStorage.setItem("platform", value);
    } catch {}
  for (const img of document.querySelectorAll<HTMLImageElement>(
    "img[data-desktop]",
  )) {
    const platform =
      value === "terminal" && img.dataset.terminal ? "terminal" : "desktop";
    const next = img.dataset[platform]!;
    if (img.getAttribute("src") !== next) {
      // Fade in on load or error, so the image never stays hidden.
      img.classList.add("swapping");
      const reveal = () => img.classList.remove("swapping");
      img.addEventListener("load", reveal, { once: true });
      img.addEventListener("error", reveal, { once: true });
      img.src = next;
    }
    if (img.alt) img.alt = img.dataset.name + " in Claude " + platform;
  }
  document.documentElement.dataset.platform = value;
}
