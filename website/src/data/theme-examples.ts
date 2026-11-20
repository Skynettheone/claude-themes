// The 20 scenes of Anthropic's theme-examples plugin (Apache-2.0), as its hooks/themes.ts
// lists them. public/theme-examples/<id>.svg holds each scene's animated SVG, rendered
// unchanged from the plugin's source; the site makes a still image of each at build time.
export interface Scene {
  id: string;
  title: string;
  about: string;
  window: "light" | "dark";
  twin?: string;
}

export const scenes: Scene[] = [
  {
    id: "honu-lagoon",
    title: "Honu Lagoon",
    about:
      "A live ASCII lagoon from above, where a tile turtle swims by a sand island.",
    window: "light",
  },
  {
    id: "koi-mosaic",
    title: "Koi Mosaic",
    about: "A tiled koi pond from above: two koi, lily pads and slow ripples.",
    window: "light",
  },
  {
    id: "halftone-dawn",
    title: "Halftone Dawn",
    about: "A two-ink riso sunrise in halftone dots that breathe outward.",
    window: "light",
    twin: "Halftone Dusk",
  },
  {
    id: "plotter-tide",
    title: "Plotter Tide",
    about: "Pen-plotter tide lines drawing themselves on warm paper.",
    window: "light",
    twin: "Plotter Tide, Night",
  },
  {
    id: "dither-dunes",
    title: "Dither Dunes",
    about:
      "One-bit dunes on sand paper, shaded in dots, under a terracotta sun.",
    window: "light",
    twin: "Dither Dunes Night",
  },
  {
    id: "paper-garden",
    title: "Paper Garden",
    about:
      "Cut-paper leaves at the edges of a warm white sheet, with one coral bloom.",
    window: "light",
    twin: "Paper Garden, Kraft",
  },
  {
    id: "halftone-dusk",
    title: "Halftone Dusk",
    about:
      "The riso sunrise on night-blue stock: an ember sun in breathing dots.",
    window: "dark",
    twin: "Halftone Dawn",
  },
  {
    id: "plotter-tide-night",
    title: "Plotter Tide, Night",
    about: "The plotter's tide chart in pale ink on blue-black night paper.",
    window: "dark",
    twin: "Plotter Tide",
  },
  {
    id: "dither-dunes-night",
    title: "Dither Dunes Night",
    about: "The same dunes after dark: pale dots on umber and an ember sun.",
    window: "dark",
    twin: "Dither Dunes",
  },
  {
    id: "paper-garden-kraft",
    title: "Paper Garden, Kraft",
    about:
      "Cut-paper leaves at the edges of dark kraft paper, with one coral bloom.",
    window: "dark",
    twin: "Paper Garden",
  },
  {
    id: "night-reef",
    title: "Night Reef",
    about: "The lagoon after dark: a turtle and a ray that glow as they swim.",
    window: "dark",
  },
  {
    id: "snow-pines",
    title: "Snow Pines",
    about:
      "An ASCII pine forest at dusk, with snow drifting down through the trees.",
    window: "dark",
  },
  {
    id: "braille-stars",
    title: "Braille Stars",
    about: "A slow night sky drawn dot by dot on a braille grid.",
    window: "dark",
  },
  {
    id: "teletext-clouds",
    title: "Block Clouds",
    about: "Night clouds built from blocks on a teletext grid, drifting in.",
    window: "dark",
  },
  {
    id: "vector-range",
    title: "Vector Range",
    about: "Phosphor mountains on black, retraced by an amber beam.",
    window: "dark",
  },
  {
    id: "departure-board",
    title: "Departure Board",
    about: "An amber LED board re-lettering itself, row by row.",
    window: "dark",
  },
  {
    id: "blueprint",
    title: "Blueprint",
    about:
      "A cyanotype sheet, with a comet going round its plotted orbit in the corner.",
    window: "dark",
  },
  {
    id: "deep-water",
    title: "Deep Water",
    about: "Light falling through deep water, and one quiet turtle.",
    window: "dark",
  },
  {
    id: "aurora",
    title: "Aurora",
    about: "Northern lights swaying over a dark ridge.",
    window: "dark",
  },
  {
    id: "ember",
    title: "Ember",
    about: "A warm glow in the corners and a few embers rising.",
    window: "dark",
  },
];
