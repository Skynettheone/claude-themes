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
