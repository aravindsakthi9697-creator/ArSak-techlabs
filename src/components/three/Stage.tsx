"use client";
import { AnimatePresence, motion } from "motion/react";
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";
import { useIsMobile, useReducedMotion } from "@/lib/env";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { A, useNav } from "@/lib/nav";
import { Arrow } from "../ui/Bits";
import type { StageState } from "./Scene";

const Scene = lazy(() => import("./Scene"));

class Guard extends Component<{ children: ReactNode; onFail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}
const canWebGL = () => {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
};

export function Stage() {
  const root = useRef<HTMLElement>(null);
  const state = useRef<StageState>({ progress: 0, active: 0 });
  const [mode, setMode] = useState<"wait" | "live" | "still">("wait");
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const [active, setActive] = useState(0);
  const [hot, setHot] = useState(false);
  const mobile = useIsMobile(), reduced = useReducedMotion();
  const { go } = useNav();

  // Text paints first. The 3D bundle is requested once the browser is idle.
  useEffect(() => {
    if (reduced || !canWebGL()) return setMode("still");
    const start = () => setMode("live");
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(start, { timeout: 900 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(start, 200);
    return () => clearTimeout(id);
  }, [reduced]);

  useEffect(() => {
    if (mode !== "live" || !root.current) return;
    const el = root.current;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    const ctx = gsap.context(() => {
      gsap.to(state.current, { progress: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 } });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
      tl.to("[data-hero]", { yPercent: -45, autoAlpha: 0, duration: 0.14 }, 0.03)
        .fromTo("[data-caption]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.2)
        .to("[data-caption]", { autoAlpha: 0, y: -40, duration: 0.06 }, 0.7)
        .to({}, { duration: 0.24 }, 0.76);
    }, el);
    ScrollTrigger.refresh();
    return () => { io.disconnect(); ctx.revert(); };
  }, [mode]);

  const onReady = useCallback(() => setReady(true), []);
  const p = projects[active];

  return (
    <section ref={root} id="top" tabIndex={-1} className={`stage ${mode === "still" ? "stage-static" : ""}`} aria-label="Introduction">
      <div className="stage-pin" id="stage-events" data-cursor={hot ? `Open ${p.name}` : undefined}>
        {mode === "still" && <>
          <img src={asset("renders/studio.webp")} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-night/70 md:bg-transparent md:bg-gradient-to-r md:from-night/95 md:via-night/70 md:to-night/20" />
        </>}
        {mode === "live" && (
          <div aria-hidden className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
            <Guard onFail={() => setMode("still")}>
              <Suspense fallback={null}><Scene state={state} mobile={mobile} running={running} onReady={onReady} onActive={setActive} onHover={setHot} onOpen={(s) => go(`/demo/${s}`)} /></Suspense>
            </Guard>
          </div>
        )}

        <div data-hero className="gutter pointer-events-none absolute inset-0 flex flex-col justify-between pb-7 pt-28 md:justify-end md:pb-12">
          <div className="mx-auto w-full max-w-[1240px]">
            <h1 className="display h-xl max-w-[11ch]">
              {["We Build", "Digital", "Experiences", "That Sell."].map((l, i) => (
                <span className="line" key={l}>
                  <span className="rise-in" style={{ animationDelay: `${0.05 + i * 0.09}s` }}>{l} </span>
                </span>
              ))}
            </h1>
          </div>
          <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-6 md:mt-8">
            <div>
              <p className="max-w-[38ch] text-lg text-[#f3e3e1]">Custom websites, online stores and promotional pages, designed and developed around your business.</p>
              <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
                <A href="/#work" className="btn btn-light">Explore Our Work <Arrow /></A>
                <A href="/#contact" className="btn btn-ghost bg-night/40">Start a Project</A>
              </div>
            </div>
            <a href="#studio" onClick={(e) => { e.preventDefault(); go("/#studio"); }} className="pointer-events-auto hidden items-center gap-4 py-2 md:flex"><span className="scroll-cue"><i /></span><span>Scroll to step<br />through the screen</span></a>
          </div>
        </div>

        {mode === "live" && (
          <div data-caption className="gutter pointer-events-none invisible absolute inset-x-0 bottom-0 pb-8 md:pb-12">
            <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-4">
              <p className="display h-md max-w-[16ch] md:!text-[2.6rem]">Your product goes in. A website comes out.</p>
              <div className="glass overflow-hidden rounded-2xl px-6 py-4 max-md:w-full">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p key={p.slug} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <strong className="block text-2xl" style={{ fontFamily: p.font.css, fontWeight: 500 }}>{p.name}</strong>
                    <span className="text-dust">{p.category}, design concept</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
