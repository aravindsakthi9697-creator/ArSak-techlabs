import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { portfolio } from "@/data/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...portfolio.map((p) => `/work/${p.slug}`)].map((path) => ({ url: site.url + path, priority: path ? 0.7 : 1 }));
}
