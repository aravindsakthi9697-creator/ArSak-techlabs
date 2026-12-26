"use client";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { NavProvider } from "@/lib/nav";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(), router = useRouter();
  return <NavProvider router={{ path, push: (p) => router.push(p, { scroll: false }), href: (h) => h }}><Chrome path={path}>{children}</Chrome></NavProvider>;
}
/** Demos bring their own header and footer, so the agency chrome steps aside. */
export function Chrome({ path, children }: { path: string; children: ReactNode }) {
  const demo = path.startsWith("/demo/");
  return <MotionConfig reducedMotion="user">{!demo && <Header />}{children}{!demo && <Footer />}<Cursor /></MotionConfig>;
}
