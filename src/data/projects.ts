export type Project = {
  slug: string;
  name: string;
  category: string;
  /** Node name in public/models/stage.glb */
  model: string;
  summary: string;
  font: { name: string; css: string };
  colors: { ground: string; ink: string; accent: string; onAccent: string; soft: string };
};

/** Fictional design concepts for the 3D intro and its demo stores. Real work is in portfolio.ts. */
export const projects: Project[] = [
  {
    slug: "fashion", name: "Orrin", category: "Fashion e-commerce", model: "bag",
    summary: "A luxury leather house where the bag is the interface. Pick a leather and the whole storefront follows.",
    font: { name: "Jost", css: "'Jost Variable', Futura, sans-serif" },
    colors: { ground: "#a9c3e0", ink: "#1b2430", accent: "#b8481a", onAccent: "#ffffff", soft: "#dbe6f2" },
  },
  {
    slug: "electronics", name: "Halcyn", category: "Electronics e-commerce", model: "phones",
    summary: "An audio store that explains itself. Specs are answered on the product, and filters respond instantly.",
    font: { name: "Rethink Sans", css: "'Rethink Sans Variable', Arial, sans-serif" },
    colors: { ground: "#ffd400", ink: "#141517", accent: "#141517", onAccent: "#ffd400", soft: "#fff1a3" },
  },
  {
    slug: "furniture", name: "Holm", category: "Furniture and interiors", model: "chair",
    summary: "Shop the room, not the catalogue. Tap the chair, the lamp or the table to see its price and add it.",
    font: { name: "Young Serif", css: "'Young Serif', Georgia, serif" },
    colors: { ground: "#b5512b", ink: "#fff3ea", accent: "#fff3ea", onAccent: "#6d2a11", soft: "#d9a07c" },
  },
  {
    slug: "beauty", name: "Ondine", category: "Beauty and cosmetics", model: "perfume",
    summary: "A fragrance you can read. Move through top, heart and base notes while the page shifts with the scent.",
    font: { name: "Cormorant", css: "'Cormorant Variable', Garamond, serif" },
    colors: { ground: "#f0b5b0", ink: "#4c1220", accent: "#7c1f33", onAccent: "#ffffff", soft: "#f9dcd8" },
  },
  {
    slug: "food", name: "Pulpa", category: "Food and beverage", model: "can",
    summary: "A sparkling juice brand with volume. Swap flavours, watch the page change colour, then build a six-pack.",
    font: { name: "Bagel Fat One", css: "'Bagel Fat One', 'Arial Black', sans-serif" },
    colors: { ground: "#ffab12", ink: "#7a1d05", accent: "#d63c0c", onAccent: "#ffffff", soft: "#ffd88a" },
  },
  {
    slug: "watch", name: "Meridiem", category: "Luxury watches", model: "watch",
    summary: "A watchmaker's site lit like a film. Change the dial, and the reference, finish and price follow.",
    font: { name: "Marcellus", css: "'Marcellus', 'Times New Roman', serif" },
    colors: { ground: "#10141c", ink: "#f1e9dd", accent: "#d8a86a", onAccent: "#10141c", soft: "#232b38" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
