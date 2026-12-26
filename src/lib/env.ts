"use client";
import { useSyncExternalStore } from "react";

const useMedia = (query: string) =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
export const useIsMobile = () => useMedia("(max-width: 767px)");
export const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
