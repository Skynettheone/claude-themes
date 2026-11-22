import { defineConfig, fontProviders } from "astro/config";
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
  // Links load ahead on hover, so moving between themes feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  // Downloaded at build time and served from the site, with metric-matched fallbacks.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "DM Sans",
      cssVariable: "--font-dm-sans",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Arial", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Lora",
      cssVariable: "--font-lora",
      weights: [500, 600],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
  // Each page lists the hashes of its own scripts, so the browser refuses any script
  // that wasn't part of the build.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloudflareinsights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: {
        // Pagefind search runs WebAssembly; Cloudflare adds its analytics beacon.
        resources: [
          "'self'",
          "'wasm-unsafe-eval'",
          "https://static.cloudflareinsights.com",
        ],
      },
      // Theme swatches set their colors with style attributes.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  vite: { plugins: [tailwind()] },
});
