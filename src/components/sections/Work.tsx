"use client";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { projects, type Project } from "@/data/projects";
import { useFinePointer, useReducedMotion } from "@/lib/env";
import { gsap, useGsap } from "@/lib/gsap";
import { A } from "@/lib/nav";
import { Arrow, CutPic, Lines, Pic } from "../ui/Bits";

export function Work() {
  return (
    <section id="work" tabIndex={-1} className="bg-night pt-24 md:pt-36">
      <div className="gutter mx-auto mb-14 flex max-w-[1400px] flex-wrap items-end justify-between gap-8 md:mb-20">
        <Lines lines={["Six stores.", "Go on, use them."]} className="h-lg" />
        <p className="max-w-[40ch] text-dust">These are concept projects for fictional brands, designed and built by us. Every one opens as a working site you can click, filter and add to a bag.</p>
      </div>
      {projects.map((p, i) => <WorkCard key={p.slug} project={p} flip={i % 2 === 1} />)}
    </section>
  );
}

function WorkCard({ project: p, flip }: { project: Project; flip: boolean }) {
  const fine = useFinePointer(), still = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 18 }), sy = useSpring(my, { stiffness: 110, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-11, 11]), rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const px = useTransform(sx, [-0.5, 0.5], [-26, 26]), py = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const move = (e: PointerEvent<HTMLElement>) => {
    if (!fine || still) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const ref = useGsap<HTMLElement>((el) => {
    const d = flip ? 1 : -1;
    // The mockup swings in from the side and squares up as the card reaches the middle of the screen.
    gsap.fromTo(el.querySelector("[data-swing]"), { rotateY: 38 * d, rotateX: 22, z: -260, xPercent: -10 * d }, { rotateY: 0, rotateX: 0, z: 0, xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 5%", scrub: 0.5 } });
    gsap.fromTo(el.querySelector("[data-pop]"), { yPercent: 45, rotate: 24 * d, scale: 0.6 }, { yPercent: 0, rotate: 0, scale: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 80%", end: "top 0%", scrub: 0.7 } });
    // Cards stack: the one underneath steps back as the next arrives.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 700px)", () => {
      gsap.to(el.firstElementChild, { scale: 0.93, ease: "none", scrollTrigger: { trigger: el, start: "bottom bottom", end: "bottom top", scrub: true } });
    });
  });

  const dark = p.slug === "watch" || p.slug === "furniture";
  return (
    <article ref={ref} className="card px-2 pb-2 sm:px-3 sm:pb-3 lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-0" onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <div className="overflow-clip rounded-[28px] md:rounded-[36px]" style={{ background: p.colors.ground, color: p.colors.ink, transformOrigin: "50% 0" }}>
        <div className={`mx-auto grid max-w-[1480px] items-center gap-10 px-6 pb-8 pt-10 md:px-12 lg:min-h-[calc(100svh-24px)] lg:gap-14 lg:pb-12 lg:pt-28 ${flip ? "lg:grid-cols-[1.5fr_1fr]" : "lg:grid-cols-[1fr_1.5fr]"}`}>
          <div className={`relative z-10 ${flip ? "lg:order-2" : ""}`}>
            <p className="font-medium">{p.category}, concept project</p>
            <h3 className="mt-3 text-[clamp(3.4rem,7vw,7rem)] leading-[.95]" style={{ fontFamily: p.font.css, fontWeight: p.slug === "electronics" ? 800 : p.slug === "beauty" ? 600 : 400, letterSpacing: "-.03em" }}>{p.name}</h3>
            <p className="mt-5 max-w-[38ch] text-lg">{p.summary}</p>
            <p className="mt-5 max-w-[42ch]"><strong className="font-semibold">Built with</strong> {p.tech.join(", ")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <A href={`/demo/${p.slug}`} aria-label={`View live demo of ${p.name}`} className={`btn ${dark ? "btn-light" : "btn-ink"}`}>View Live Demo <Arrow /></A>
              <A href={`/work/${p.slug}`} aria-label={`View project details for ${p.name}`} className="btn btn-ghost">View Project Details</A>
            </div>
          </div>
          <A href={`/demo/${p.slug}`} tabIndex={-1} aria-hidden data-cursor={`Open ${p.name}`} className="scene block">
            <div data-swing className="p3d">
              <motion.div className="p3d relative pb-[9%]" style={{ rotateX, rotateY }}>
                <div className="browser"><div className="browser-bar"><i /><i /><i /><span className="ml-3">{p.name.toLowerCase()}.example</span></div>
                  <div className="shot" style={{ ["--shot-h" as string]: "35.3%" }}><Pic name={`screens/${p.slug}`} wide={1200} w={1200} h={2040} sizes="(min-width:1024px) 58vw, 92vw" /></div></div>
                <motion.div className={`absolute bottom-0 w-[19%] overflow-hidden rounded-[clamp(10px,1.6vw,24px)] border-[clamp(3px,.45vw,6px)] border-[#1d1a1b] shadow-[0_30px_50px_-12px_rgb(0_0_0/.55)] ${flip ? "right-[4%]" : "left-[4%]"}`} style={{ z: 70, x: px, y: py }}>
                  <Pic name={`screens/${p.slug}-m`} wide={600} w={600} h={1236} sizes="14vw" className="block w-full" />
                </motion.div>
                <motion.div className={`pointer-events-none absolute -bottom-[2%] w-[40%] ${flip ? "-left-[7%]" : "-right-[7%]"}`} style={{ z: 130, x: px, y: py }}>
                  <div data-pop><CutPic slug={p.slug} sizes="(min-width:1024px) 24vw, 38vw" className="w-full drop-shadow-[0_30px_24px_rgb(0_0_0/.35)]" /></div>
                </motion.div>
              </motion.div>
            </div>
          </A>
        </div>
      </div>
    </article>
  );
}
