import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { productionOrigin } from "./site.mjs";

export default defineConfig({
  site: productionOrigin,
  integrations: [
    react(),
    sitemap({
      filter: (url) => !/\/404(?:\.html|\/)?$/.test(url),
      customSitemaps: [productionOrigin + "/theme-images.xml"],
    }),
  ],
  vite: { plugins: [tailwind()] },
});
