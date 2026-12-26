import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: site.url + path, priority: path ? 0.7 : 1 }));
}
