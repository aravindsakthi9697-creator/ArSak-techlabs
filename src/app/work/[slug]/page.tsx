import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { getPortfolio, portfolio } from "@/data/portfolio";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => portfolio.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPortfolio((await params).slug);
  return p ? { title: `${p.name}, ${p.category.toLowerCase()}`, description: p.summary, alternates: { canonical: `/work/${p.slug}` } } : {};
}
export default async function Page({ params }: P) {
  const p = getPortfolio((await params).slug);
  return p ? <CaseStudy key={p.slug} project={p} /> : notFound();
}
