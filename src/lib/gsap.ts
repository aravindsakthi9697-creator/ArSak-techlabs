"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { prefersReduced } from "./env";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile address bars resize the viewport constantly. Ignore that.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Runs a GSAP setup scoped to an element and cleans it up. Skipped entirely for reduced motion. */
export function useGsap<T extends HTMLElement>(setup: (el: T) => void) {
  const ref = useRef<T>(null);
  const fn = useRef(setup);
  useEffect(() => {
    if (!ref.current || prefersReduced()) return;
    const el = ref.current;
    const ctx = gsap.context(() => fn.current(el), el);
    return () => ctx.revert();
  }, []);
  return ref;
}
export { gsap, ScrollTrigger };
