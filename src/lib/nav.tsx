"use client";
import Lenis from "lenis";
import { useAnimate } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { prefersReduced } from "./env";
import { gsap, ScrollTrigger } from "./gsap";
import { Mark } from "@/components/ui/Mark";

/** The router is injected, so the same UI runs in Next.js and in the static preview. */
export type Router = { path: string; push: (path: string) => void; href: (h: string) => string };
type Ctx = Router & { go: (href: string) => void; lock: (on: boolean) => void };
const NavCtx = createContext<Ctx | null>(null);
export const useNav = () => {
  const c = useContext(NavCtx);
  if (!c) throw new Error("useNav must be used inside NavProvider");
  return c;
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function NavProvider({ router, children }: { router: Router; children: ReactNode }) {
  const { path, push, href } = router;
  const lenis = useRef<Lenis | null>(null);
  const pending = useRef<{ hash: string; covered: boolean } | null>(null);
  const [scope, animate] = useAnimate<HTMLDivElement>();

  // Lenis drives the scroll, GSAP drives the clock: one loop for everything.
  useEffect(() => {
    if (prefersReduced()) return;
    const l = new Lenis({ lerp: 0.11, anchors: false });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  const scrollTo = useCallback((hash: string, immediate = false) => {
    const el = hash ? document.getElementById(hash) : null;
    if (hash && !el) return;
    if (lenis.current) {
      lenis.current.resize();
      lenis.current.scrollTo(el ?? 0, { immediate, force: true, duration: immediate ? undefined : 1.5 });
    } else window.scrollTo(0, el ? el.getBoundingClientRect().top + window.scrollY : 0);
    if (el && !immediate) el.focus({ preventScroll: true });
  }, []);

  const go = useCallback(
    async (to: string) => {
      const [p, hash = ""] = to.split("#");
      const target = p || path;
      if (target === path) return scrollTo(hash);
      if (pending.current) return;
      const covered = !prefersReduced();
      pending.current = { hash, covered };
      if (covered) {
        scope.current.style.visibility = "visible";
        await animate(scope.current, { x: ["-130%", "0%"] }, { duration: 0.6, ease: [0.7, 0, 0.2, 1] });
      }
      push(target);
    },
    [path, push, scrollTo, animate, scope],
  );

  useIsoLayoutEffect(() => {
    const job = pending.current;
    if (!job) return;
    pending.current = null;
    let alive = true;
    const settle = () => {
      if (!alive) return;
      ScrollTrigger.refresh();
      scrollTo(job.hash, true);
      if (job.covered)
        animate(scope.current, { x: ["0%", "130%"] }, { duration: 0.75, ease: [0.7, 0, 0.2, 1], delay: 0.12 }).then(() => {
          if (scope.current) scope.current.style.visibility = "hidden";
        });
    };
    const id = window.setTimeout(settle, 60);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [path]);

  // Late fonts and images move things, so measure again once they are in.
  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(r);
    window.addEventListener("load", r);
    return () => window.removeEventListener("load", r);
  }, [path]);

  const lock = useCallback((on: boolean) => {
    if (on) lenis.current?.stop();
    else lenis.current?.start();
    document.documentElement.style.overflow = on ? "hidden" : "";
  }, []);

  return (
    <NavCtx.Provider value={{ path, push, href, go, lock }}>
      {children}
      <div aria-hidden className="page-wipe-clip">
        <div ref={scope} className="page-wipe"><Mark className="h-24 text-white" /></div>
      </div>
    </NavCtx.Provider>
  );
}

/** Internal link: a real href for search engines and new tabs, an animated transition for clicks. */
export function A({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const nav = useNav();
  return (
    <a
      href={nav.href(href)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        nav.go(href);
      }}
      {...rest}
    />
  );
}
