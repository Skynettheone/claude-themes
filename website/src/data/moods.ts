/** The collections of creators' themes at /animated-themes/<mood>/. */
export const moodPages: Record<
  string,
  { title: string; intro: string; plural: string }
> = {
  calm: {
    title: "Calm",
    plural: "calm",
    intro:
      "Slow, quiet scenes that stay in the background while you read: still water, drifting clouds, soft light and gardens.",
  },
  focus: {
    title: "Focus",
    plural: "focus",
    intro:
      "Scenes with little going on, for long sessions. They give the window some depth without asking for your attention.",
  },
  nature: {
    title: "Nature",
    plural: "nature",
    intro:
      "Beaches, forests, ponds, mountains and gardens behind your conversation, from pixel art to painted scenes.",
  },
  space: {
    title: "Space",
    plural: "space",
    intro:
      "A black hole, a spiral galaxy, constellations and the edge of the Earth from orbit. Most are dark, so they suit dark mode.",
  },
  city: {
    title: "City",
    plural: "city",
    intro:
      "Neon rooftops, night markets, famous bridges, harbors and quiet side streets behind your conversation.",
  },
  retro: {
    title: "Retro",
    plural: "retro",
    intro:
      "Synthwave sunsets, neon alleys, art deco posters and clockwork, plus green-on-black screens for the terminal.",
  },
  playful: {
    title: "Playful",
    plural: "playful",
    intro:
      "Scenes with characters and small surprises: penguins, capybaras, cats, a dragon and busy little shops.",
  },
  seasonal: {
    title: "Seasonal",
    plural: "seasonal",
    intro:
      "Cherry blossom, a summer coast road, autumn forests and plenty of snow, for when you want the window to match the time of year.",
  },
};
