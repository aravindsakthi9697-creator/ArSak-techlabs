"use client";
import { lazy, Suspense } from "react";
import { getProject } from "@/data/projects";

/** Each storefront is its own chunk, so visitors only download the one they open. */
const demos: Record<string, ReturnType<typeof lazy<typeof import("./Fashion").default>>> = {
  fashion: lazy(() => import("./Fashion")), electronics: lazy(() => import("./Electronics")), furniture: lazy(() => import("./Furniture")),
  beauty: lazy(() => import("./Beauty")), food: lazy(() => import("./Food")), watch: lazy(() => import("./Watch")),
};
export function Demo({ slug }: { slug: string }) {
  const project = getProject(slug), View = demos[slug];
  if (!project || !View) return null;
  return <Suspense fallback={<div className="min-h-screen" style={{ background: project.colors.ground }} />}><View project={project} /></Suspense>;
}
