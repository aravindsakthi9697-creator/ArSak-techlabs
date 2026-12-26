export type Project = {
  slug: string;
  name: string;
  category: string;
  /** Node name in public/models/stage.glb */
  model: string;
  summary: string;
  brief: string;
  approach: { title: string; body: string }[];
  tech: string[];
  font: { name: string; css: string };
  colors: { ground: string; ink: string; accent: string; onAccent: string; soft: string };
  palette: string[];
  features: string[];
};

/** All six brands are fictional. They exist to show what the studio can build. */
export const projects: Project[] = [
  {
    slug: "fashion", name: "Orrin", category: "Fashion e-commerce", model: "bag",
    summary: "A luxury leather house where the bag is the interface. Pick a leather and the whole storefront follows.",
    brief: "Luxury stores often bury the product under menus and banners. Orrin puts one bag at the centre of the screen and lets everything else step back.",
    approach: [
      { title: "One hero product", body: "The bag fills the first screen, larger than any headline, so the first thing a shopper reads is the object itself." },
      { title: "Colour as navigation", body: "Choosing a leather re-lights the page around it, which makes browsing feel like handling the product." },
      { title: "A quiet purchase path", body: "Price, material and add to bag share one line. The bag opens in place, without a page load." },
    ],
    tech: ["Next.js", "Shopify Storefront API", "GSAP", "Tailwind CSS"],
    font: { name: "Jost", css: "'Jost Variable', Futura, sans-serif" },
    colors: { ground: "#a9c3e0", ink: "#1b2430", accent: "#b8481a", onAccent: "#ffffff", soft: "#dbe6f2" },
    palette: ["#a9c3e0", "#c4541d", "#5a1220", "#efe6d8", "#1b2430"],
    features: ["Leather selector", "In-page bag", "Editorial product grid"],
  },
  {
    slug: "electronics", name: "Halcyn", category: "Electronics e-commerce", model: "phones",
    summary: "An audio store that explains itself. Specs are answered on the product, and filters respond instantly.",
    brief: "Tech shoppers compare. Halcyn gives them the facts at a glance, then gets out of the way.",
    approach: [
      { title: "Specs on the object", body: "Battery, weight and driver size sit beside the headphones they describe, in type you can read from a distance." },
      { title: "Filter without waiting", body: "The range filters on the client, so switching from speakers to earbuds never reloads the page." },
      { title: "Compare in one view", body: "Battery life is drawn as bars to scale, so the difference is visible before it is read." },
    ],
    tech: ["React", "TypeScript", "Headless commerce", "Motion"],
    font: { name: "Rethink Sans", css: "'Rethink Sans Variable', Arial, sans-serif" },
    colors: { ground: "#ffd400", ink: "#141517", accent: "#141517", onAccent: "#ffd400", soft: "#fff1a3" },
    palette: ["#ffd400", "#141517", "#dcdee1", "#ff5a1f", "#ffffff"],
    features: ["Instant filters", "Battery comparison", "Quick add"],
  },
  {
    slug: "furniture", name: "Holm", category: "Furniture and interiors", model: "chair",
    summary: "Shop the room, not the catalogue. Tap the chair, the lamp or the table to see its price and add it.",
    brief: "Furniture is bought in context. Holm opens on a finished room and lets shoppers take it apart.",
    approach: [
      { title: "The room is the menu", body: "Hotspots on the chair, table and lamp open a price card right where the shopper is looking." },
      { title: "Space to breathe", body: "Wide margins and a two-column rhythm give each piece the room it would have in a showroom." },
      { title: "Story with a purpose", body: "Material notes sit next to the pieces they describe, answering questions that would block a purchase." },
    ],
    tech: ["Next.js", "Sanity CMS", "GSAP", "Tailwind CSS"],
    font: { name: "Young Serif", css: "'Young Serif', Georgia, serif" },
    colors: { ground: "#b5512b", ink: "#fff3ea", accent: "#fff3ea", onAccent: "#6d2a11", soft: "#d9a07c" },
    palette: ["#b5512b", "#24459c", "#e6c2a6", "#6d2a11", "#fff3ea"],
    features: ["Shoppable room", "Material stories", "Two-column catalogue"],
  },
  {
    slug: "beauty", name: "Ondine", category: "Beauty and cosmetics", model: "perfume",
    summary: "A fragrance you can read. Move through top, heart and base notes while the page shifts with the scent.",
    brief: "You cannot smell a website. Ondine turns a perfume's structure into something to explore instead.",
    approach: [
      { title: "Notes you can turn", body: "Each layer of the scent has its own tint and description, revealed in the order you would smell them." },
      { title: "Soft, slow motion", body: "Longer easing and gentle fades set a calmer pace than a typical store." },
      { title: "Ritual sets", body: "Products are shown as a small routine, which makes the second item an easy choice." },
    ],
    tech: ["Shopify", "Liquid", "GSAP", "Klaviyo"],
    font: { name: "Cormorant", css: "'Cormorant Variable', Garamond, serif" },
    colors: { ground: "#f0b5b0", ink: "#4c1220", accent: "#7c1f33", onAccent: "#ffffff", soft: "#f9dcd8" },
    palette: ["#f0b5b0", "#7c1f33", "#e7c08a", "#b3202c", "#f9dcd8"],
    features: ["Scent explorer", "Ritual sets", "Refill service story"],
  },
  {
    slug: "food", name: "Pulpa", category: "Food and beverage", model: "can",
    summary: "A sparkling juice brand with volume. Swap flavours, watch the page change colour, then build a six-pack.",
    brief: "Drinks sell on appetite. Pulpa is loud, quick and built around one playful action: mixing your own pack.",
    approach: [
      { title: "Flavour takes over", body: "Choosing a can floods the whole page with its colour. There is no doubt about what you picked." },
      { title: "Build a pack", body: "Tap to fill six slots. The page counts down as you go, then offers the finished crate." },
      { title: "Made for thumbs", body: "Large targets and short copy keep the path to checkout quick on a phone." },
    ],
    tech: ["Shopify Hydrogen", "React", "Motion", "Tailwind CSS"],
    font: { name: "Bagel Fat One", css: "'Bagel Fat One', 'Arial Black', sans-serif" },
    colors: { ground: "#ffab12", ink: "#7a1d05", accent: "#d63c0c", onAccent: "#ffffff", soft: "#ffd88a" },
    palette: ["#ffab12", "#ff5a1f", "#ff5f7e", "#2f8f4e", "#7a1d05"],
    features: ["Flavour switcher", "Six-pack builder", "Mixed-pack pricing"],
  },
  {
    slug: "watch", name: "Meridiem", category: "Luxury watches", model: "watch",
    summary: "A watchmaker's site lit like a film. Change the dial, and the reference, finish and price follow.",
    brief: "A high-value purchase needs confidence. Meridiem slows the pace down and brings the detail forward.",
    approach: [
      { title: "Cinematic opening", body: "A low, close camera and a single warm key light give the watch the presence of a title shot." },
      { title: "Dial configurator", body: "Four references switch in place with their own case, strap and price." },
      { title: "Enquire, don't add to cart", body: "At this price people want a conversation, so the main action reserves a private viewing." },
    ],
    tech: ["Next.js", "React Three Fiber", "Sanity CMS", "GSAP"],
    font: { name: "Marcellus", css: "'Marcellus', 'Times New Roman', serif" },
    colors: { ground: "#10141c", ink: "#f1e9dd", accent: "#d8a86a", onAccent: "#10141c", soft: "#232b38" },
    palette: ["#10141c", "#d8a86a", "#6d1220", "#0e3b36", "#f1e9dd"],
    features: ["Dial configurator", "Private viewing request", "Movement details"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
