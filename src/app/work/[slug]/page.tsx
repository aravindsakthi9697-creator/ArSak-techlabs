import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { getProject, projects } from "@/data/projects";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name}, ${p.category.toLowerCase()} concept`, description: p.summary, alternates: { canonical: `/work/${p.slug}` } } : {};
}
export default async function Page({ params }: P) {
  const p = getProject((await params).slug);
  return p ? <CaseStudy key={p.slug} project={p} /> : notFound();
}
