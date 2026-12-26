"use client";
import { nextProject, type Project } from "@/data/projects";
import { gsap, useGsap } from "@/lib/gsap";
import { A } from "@/lib/nav";
import { Arrow, CutPic, HeroPic, Lines, Pic, ProductPic, Rise } from "../ui/Bits";

export function CaseStudy({ project: p }: { project: Project }) {
  const n = nextProject(p.slug), dark = p.slug === "watch" || p.slug === "furniture";
  const ref = useGsap<HTMLElement>((el) => {
    gsap.to("[data-hero-img]", { yPercent: 14, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "+=900", scrub: true } });
    gsap.fromTo("[data-tilt]", { rotateX: 34, scale: 0.86 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: "[data-tilt]", start: "top 100%", end: "top 25%", scrub: 0.4 } });
    gsap.fromTo("[data-long]", { yPercent: 0 }, { yPercent: -62, ease: "none", scrollTrigger: { trigger: "[data-tilt]", start: "top 25%", end: "bottom 20%", scrub: 0.6 } });
  });
  return (
    <main id="main" tabIndex={-1} ref={ref} className="overflow-clip bg-paper text-night outline-none">
      <section style={{ background: p.colors.ground, color: p.colors.ink }}>
        <div className="gutter mx-auto max-w-[1400px] pb-12 pt-32 md:pt-40">
          <p className="font-medium">{p.category}, concept project</p>
          <h1 className="mt-2 text-[clamp(4.4rem,17vw,16rem)] leading-[.86]" style={{ fontFamily: p.font.css, letterSpacing: "-.04em" }}>{p.name}</h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8"><p className="max-w-[44ch] text-xl">{p.summary}</p><A href={`/demo/${p.slug}`} className={`btn ${dark ? "btn-light" : "btn-ink"}`}>View Live Demo <Arrow /></A></div>
        </div>
        <div className="h-[clamp(300px,64vw,860px)] overflow-hidden"><HeroPic data-hero-img slug={p.slug} eager alt={`${p.name} campaign image`} className="-mt-[6%] h-[112%] w-full object-cover" /></div>
      </section>
      <section className="gutter mx-auto grid max-w-[1400px] gap-12 py-20 md:py-32 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div><h2 className="sr-only">The brief</h2><p className="display h-md !font-medium !leading-[1.2] md:!text-[2.7rem]">{p.brief}</p></div>
        <dl className="grid content-start gap-6">
          <div className="border-t border-night/20 pt-4"><dt className="font-semibold">Technology</dt><dd className="mt-1 text-ash">{p.tech.join(", ")}</dd></div>
          <div className="border-t border-night/20 pt-4"><dt className="font-semibold">Key features</dt><dd className="mt-1 text-ash">{p.features.join(", ")}</dd></div>
          <div className="border-t border-night/20 pt-4"><dt className="font-semibold">Status</dt><dd className="mt-1 text-ash">Concept for a fictional brand. The demo runs in React; the commerce stack listed is what we would use for a live launch.</dd></div>
        </dl>
      </section>
      <section className="scene gutter pb-20 md:pb-32" aria-label="Storefront"><div data-tilt className="browser mx-auto max-w-[1240px]"><div className="browser-bar"><i /><i /><i /><span className="ml-3">{p.name.toLowerCase()}.example</span></div><div className="aspect-[15/9] overflow-hidden"><Pic data-long name={`screens/${p.slug}`} wide={1200} w={1200} h={2040} sizes="(min-width:1240px) 1240px, 92vw" alt={`${p.name} storefront, full page`} className="w-full" /></div></div></section>
      <section className="gutter mx-auto max-w-[1400px] pb-20 md:pb-32">
        <Lines lines={["How it works"]} className="h-lg mb-12" />
        <Rise className="grid gap-3 md:grid-cols-3">{p.approach.map((a, i) => <article key={a.title} className="overflow-hidden rounded-[24px] bg-white"><ProductPic slug={p.slug} n={i + 2} sizes="(min-width:768px) 33vw, 100vw" className="aspect-[5/4] w-full object-cover" /><div className="p-7"><h3 className="text-[1.4rem] font-semibold leading-tight" style={{ fontStretch: "112%" }}>{a.title}</h3><p className="mt-3 text-ash">{a.body}</p></div></article>)}</Rise>
      </section>
      <section className="grid md:grid-cols-[1fr_1fr]"><h2 className="sr-only">Design system</h2>
        <div className="grid min-h-[320px] content-center px-[max(20px,5vw)] py-14" style={{ background: p.colors.soft, color: dark && p.slug === "watch" ? p.colors.ink : p.slug === "furniture" ? "#4d1c0a" : p.colors.ink }}><p className="text-[clamp(5rem,12vw,11rem)] leading-none" style={{ fontFamily: p.font.css }}>Aa</p><p className="mt-3 text-lg">{p.font.name}</p></div>
        <ul className="flex min-h-[320px]" aria-label="Colour palette">{p.palette.map((c) => <li key={c} className="flex-1 transition-[flex] duration-500 hover:flex-[1.8]" style={{ background: c }}><span className="sr-only">{c}</span></li>)}</ul>
      </section>
      <A href={`/work/${n.slug}`} data-cursor={`See ${n.name}`} className="group block overflow-clip" style={{ background: n.colors.ground, color: n.colors.ink }}>
        <div className="gutter mx-auto grid max-w-[1400px] items-center py-16 md:grid-cols-[1.4fr_1fr]"><div><p className="text-lg font-medium">Next project</p><p className="text-[clamp(3.6rem,11vw,11rem)] leading-none" style={{ fontFamily: n.font.css, letterSpacing: "-.04em" }}>{n.name}</p></div><CutPic slug={n.slug} sizes="(min-width:768px) 38vw, 90vw" className="w-full transition-transform duration-1000 ease-studio group-hover:-rotate-6 group-hover:scale-110" /></div>
      </A>
    </main>
  );
}
