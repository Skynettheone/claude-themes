// The site's light/dark choice. "system" follows the device; the others are saved.
// Layout.astro repeats this inline before first paint to avoid a flash.
export type ThemeChoice = "light" | "dark" | "system";
const key = "theme";

export function getChoice(): ThemeChoice {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can be blocked.
  }
  return "system";
}

export function isDark(choice = getChoice()) {
  return choice === "system"
    ? matchMedia("(prefers-color-scheme: dark)").matches
    : choice === "dark";
}

export function setChoice(choice: ThemeChoice) {
  try {
    if (choice === "system") localStorage.removeItem(key);
    else localStorage.setItem(key, choice);
  } catch {}
  const dark = isDark(choice);
  // Briefly ease every color change, unless motion is reduced.
  const root = document.documentElement;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), 360);
  }
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  window.dispatchEvent(new CustomEvent("themechange", { detail: choice }));
}
