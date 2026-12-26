import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/components/shell/Shell";
import { site } from "@/config/site";
import { services } from "@/data/content";
import "./globals.css";

const title = `${site.name} | Websites and online stores that sell`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title, description: site.description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name} studio` }] },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#160709" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: site.legalName, url: site.url, email: site.email, description: site.description, image: `${site.url}/og.jpg`,
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.body } })) },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Shell>{children}</Shell>
    </body></html>
  );
}
