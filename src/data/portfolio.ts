export type PortfolioProject = {
  slug: string;
  name: string;
  category: string;
  /** Opens in a new tab */
  url: string;
  summary: string;
  overview: string;
  facts: { title: string; body: string }[];
  highlights: { title: string; body: string }[];
  tech: string[];
  font: { name: string; css: string; title: string; weight: number };
  colors: { ground: string; ink: string; soft: string; onSoft: string };
  palette: string[];
  /** Dark card background, so buttons switch to the light style */
  dark: boolean;
};

/** Completed demo projects. Screenshots live in public/screens and public/renders under the same slug. */
export const portfolio: PortfolioProject[] = [
  {
    slug: "nutvana", name: "Nutvana", category: "E-commerce website", url: "https://sample-template-ecommerce.vercel.app",
    summary: "A complete online store for dry fruits and nuts, from product search to checkout, with a dashboard to run it all.",
    overview: "Nutvana shows what a small food brand needs to sell online: a clear catalogue, a quick route to checkout and one place to manage products, orders and branding.",
    facts: [
      { title: "Features", body: "Product search, categories, pack sizes, wishlist, slide-out cart, checkout and admin dashboard" },
      { title: "Technology", body: "Next.js, React, Tailwind CSS, Supabase and Razorpay" },
    ],
    highlights: [
      { title: "Design highlights", body: "Warm brand colours, generous product images and clear discount labels keep attention on the products." },
      { title: "Shopping experience", body: "Shoppers choose a pack size, add to cart without leaving the page and see their savings before checkout." },
      { title: "Responsive development", body: "On phones, the store moves to a two-column product grid with search always within reach." },
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase", "Razorpay"],
    font: { name: "System sans-serif", css: "ui-sans-serif, system-ui, sans-serif", title: "inherit", weight: 700 },
    colors: { ground: "#5b3a29", ink: "#fff3e2", soft: "#e8a33d", onSoft: "#2b1a10" },
    palette: ["#5b3a29", "#e8a33d", "#525d2f", "#fafaf9", "#1c1917"],
    dark: true,
  },
  {
    slug: "eggs", name: "Every Egg", category: "Promotional single-page website", url: "https://egg-website-five.vercel.app",
    summary: "A single page that introduces an egg brand through scroll-led storytelling, playful motion and packaging you can turn around.",
    overview: "Two products, one page, one clear message. This site introduces a farm brand's chicken and quail eggs and leads visitors from first impression to getting in touch.",
    facts: [
      { title: "Purpose", body: "Present the brand, explain both products and pack sizes, and invite enquiries from shops and partners" },
      { title: "Technology", body: "HTML, CSS and JavaScript, with no framework to load" },
    ],
    highlights: [
      { title: "Design highlights", body: "Butter yellow and sage green give each product its own world, joined by expressive serif headlines." },
      { title: "Animation features", body: "An egg cracks open as you scroll, a 3D carton turns when you drag it and boxes open as they come into view." },
      { title: "Responsive development", body: "The whole story works by touch on phones, with simpler motion for visitors who prefer it." },
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    font: { name: "Fraunces", css: "'Fraunces Variable', Georgia, serif", title: "'Fraunces Variable', Georgia, serif", weight: 600 },
    colors: { ground: "#ffd75e", ink: "#2b2118", soft: "#9fb196", onSoft: "#1f2a1b" },
    palette: ["#ffd75e", "#9fb196", "#ff9a3d", "#fff4d9", "#2b2118"],
    dark: false,
  },
];

export const getPortfolio = (slug: string) => portfolio.find((p) => p.slug === slug);
export const nextPortfolio = (slug: string) => portfolio[(portfolio.findIndex((p) => p.slug === slug) + 1) % portfolio.length];
