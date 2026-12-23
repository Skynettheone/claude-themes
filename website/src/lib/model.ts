export interface Theme {
  slug: string;
  name: string;
  family: string;
  familyName: string;
  mode: "Light" | "Dark" | "System";
  colors: string[];
  terminal: boolean;
  description: string;
}
export const pageSize = 24;
export const repo = "https://github.com/Skynettheone/claude-themes";
export type Section =
  "creators" | "themes" | "families" | "terminal" | "install" | "contribute";
export const navigation: { id: Section; label: string; href: string }[] = [
  { id: "creators", label: "Creators", href: "/creators/" },
  { id: "themes", label: "Color library", href: "/#archive" },
  { id: "families", label: "Families", href: "/families/" },
  { id: "terminal", label: "Terminal", href: "/terminal-themes/" },
  { id: "install", label: "Install", href: "/install/" },
];
/** The previews a theme has: always the desktop app, and the terminal when it ships one. */
export const platformsOf = (theme: Pick<Theme, "terminal">) =>
  theme.terminal ? (["desktop", "terminal"] as const) : (["desktop"] as const);
/** A theme's background and Claude accent, split corner to corner: its swatch in lists. */
export const themeChip = ({ colors }: Pick<Theme, "colors">) =>
  `linear-gradient(135deg, ${colors[0]} 50%, ${colors[2]} 50%)`;
export const themePath = (slug: string) => "/themes/" + slug + "/";
export const previewPath = (theme: Theme, platform = "desktop") =>
  "/previews/" + theme.family + "/" + theme.slug + "-" + platform + ".svg";
export function listingPath(page: number, family?: string) {
  const base = family ? "/families/" + family + "/" : "/";
  if (page === 1) return base;
  return (family ? base : "/themes/") + "page/" + page + "/";
}
export const installCommand = (slug: string) =>
  "claude plugin install " + slug + " --marketplace Skynettheone/claude-themes";
export function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}
