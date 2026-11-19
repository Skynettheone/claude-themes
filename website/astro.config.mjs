import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";

const site =
  process.env.SITE_URL || process.env.CF_PAGES_URL || "http://localhost:4321";
export default defineConfig({
  site,
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwind()] },
});
