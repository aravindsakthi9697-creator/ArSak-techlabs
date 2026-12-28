"use client";
import { principles } from "@/data/content";
import { gsap, useGsap } from "@/lib/gsap";
import { CutPic, Rise } from "../ui/Bits";

const text = "We are ArSak TechLabs, a web design and development studio. We create websites that present your business clearly, look unmistakably yours and turn visitors into customers.";

export function About() {
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll("[data-w]"), { opacity: 0.22 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: "[data-words]", start: "top 78%", end: "bottom 52%", scrub: true } });
    gsap.fromTo("[data-slab]", { xPercent: 30 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: "[data-art]", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo("[data-obj]", { rotate: 12, y: 90, scale: 0.86 }, { rotate: -6, y: -60, scale: 1.04, ease: "none", scrollTrigger: { trigger: "[data-art]", start: "top bottom", end: "bottom top", scrub: 0.4 } });
  });
  return (
    <section ref={ref} id="studio" tabIndex={-1} className="overflow-clip bg-paper text-night">
      <div className="gutter mx-auto max-w-[1400px] pb-20 pt-24 md:pb-32 md:pt-36">
        <h2 data-words className="display h-lg !font-medium !leading-[1.08]" aria-label={text}>
          {text.split(" ").map((w, i) => <span key={i} data-w aria-hidden>{w} </span>)}
        </h2>
        <div className="mt-16 grid items-center gap-12 md:mt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div data-art className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div data-slab className="absolute inset-[8%] bg-signal" style={{ clipPath: "polygon(30% 0,100% 0,70% 100%,0 100%)" }} />
            <div data-obj className="relative"><CutPic slug="fashion" sizes="(min-width:1024px) 45vw, 90vw" alt="Cognac leather bag, 3D product render made in the studio" className="w-full" /></div>
          </div>
          <Rise className="grid">
            {principles.map((p) => (
              <div key={p.title} className="grid gap-x-8 gap-y-1 border-t border-night/20 py-6 last:border-b sm:grid-cols-[1fr_1.35fr]">
                <h3 className="text-xl font-semibold leading-snug" style={{ fontStretch: "112%", letterSpacing: "-.02em" }}>{p.title}</h3>
                <p className="text-ash">{p.body}</p>
              </div>
            ))}
          </Rise>
        </div>
      </div>
    </section>
  );
}
