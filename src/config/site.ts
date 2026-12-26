/** Everything you need to rebrand the site lives here. */
export const site = {
  name: "ArSak TechLabs",
  legalName: "ArSak TechLabs",
  tagline: "We Build Digital Experiences That Sell.",
  description:
    "ArSak TechLabs is a creative web development studio. We design and build custom websites, e-commerce stores and interactive 3D experiences for ambitious brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://arsaktechlabs.example",
  // Placeholder contact details: replace here or through .env.local
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "aravindsakthi9697@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "15550100199",
  whatsappLabel: "+1 555 010 0199",
  whatsappMessage: "Hi ArSak TechLabs, I'd like to talk about a website project.",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Studio", href: "/#studio" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Why us", href: "/#why" },
  ],
} as const;

export const whatsappLink = (text: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
