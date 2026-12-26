import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { Demo } from "@/demos";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProject((await params).slug);
  // Fictional shops should not turn up in search results as real ones.
  return p ? { title: `${p.name} live demo`, description: `Concept storefront. ${p.summary}`, robots: { index: false, follow: true } } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  return getProject(slug) ? <Demo slug={slug} /> : notFound();
}
