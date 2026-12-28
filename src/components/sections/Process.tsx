"use client";
import { useState } from "react";
import { steps } from "@/data/content";
import { gsap, ScrollTrigger, useGsap } from "@/lib/gsap";
import { CutPic, Lines } from "../ui/Bits";

export function Process() {
  const [step, setStep] = useState(0);
  const ref = useGsap<HTMLElement>((el) => {
    el.querySelectorAll("[data-step]").forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 58%", end: "bottom 58%", onToggle: (t) => t.isActive && setStep(i) }));
    gsap.fromTo("[data-rail]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 58%", end: "bottom 58%", scrub: true } });
    el.querySelectorAll("[data-step] > div").forEach((s) => gsap.from(s, { x: 70, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 85%", once: true } }));
  });
  return (
    <section ref={ref} id="process" tabIndex={-1} className="overflow-x-clip bg-oxblood">
      <div className="gutter mx-auto max-w-[1400px] py-24 md:py-36">
        <Lines lines={["From first idea", "to live website"]} className="h-lg" />
        <div className="mt-10 grid gap-x-16 lg:mt-4 lg:grid-cols-[1.15fr_1fr]">
          <div className="sticky top-[84px] z-10 -mx-1 self-start bg-oxblood px-1 py-3 lg:top-0 lg:flex lg:h-svh lg:items-center lg:py-0"><Build step={step} /></div>
          <ol data-steps className="relative max-lg:mt-6">
            <span aria-hidden className="absolute bottom-0 left-0 top-0 w-[3px] bg-white/15"><span data-rail className="block size-full origin-top bg-signal" /></span>
            {steps.map((s, i) => (
              <li key={s.title} data-step className="flex min-h-[46svh] items-center pl-8 md:pl-12 lg:min-h-[62svh]">
                <div className="transition-opacity duration-500" style={{ opacity: step === i ? 1 : undefined }}>
                  <p className="font-semibold text-[#ff8a75]">Step {i + 1} of {steps.length}</p>
                  <h3 className="display mt-2 text-[clamp(1.9rem,3.6vw,3.3rem)]">{s.title}</h3>
                  <p className="mt-4 max-w-[38ch] text-lg text-dust">{s.body}</p>
                  <p className="mt-4 font-semibold">{s.out}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** One artboard that matures through all six steps. Everything is a CSS transition keyed on `step`. */
function Build({ step }: { step: number }) {
  const at = (n: number) => step >= n;
  const T = "transition-all duration-700 ease-studio";
  const notes = [{ t: "Who buys?", x: 8, y: 14, r: -5 }, { t: "What stops them?", x: 40, y: 34, r: 3 }, { t: "One clear goal", x: 14, y: 60, r: -2 }, { t: "Success = orders", x: 54, y: 68, r: 5 }];
  const say = ["Sticky notes from the first conversation", "A sitemap", "The approved design", "The design as code", "The same page on every screen", "Live"][step];
  return (
    <div className="scene w-full" role="img" aria-label={`Illustration: ${say}`}>
      <div className={`relative mx-auto aspect-[4/3] w-full max-w-[660px] max-lg:aspect-[16/10] ${T}`} style={{ transform: at(5) ? "none" : at(2) ? "rotateY(9deg) rotateX(4deg)" : "rotateY(16deg) rotateX(9deg)" }}>
        <div className={`absolute inset-0 overflow-hidden rounded-2xl border-2 ${T}`} style={{ background: at(3) ? "#a9c3e0" : at(2) ? "#fff" : "rgb(255 255 255 / .05)", borderColor: at(2) ? "transparent" : "rgb(255 255 255 / .3)", borderStyle: at(2) ? "solid" : "dashed", transform: step === 4 ? "scale(.74) translate(-14%,-10%)" : "none", color: "#1b2430" }}>
          {/* 1. notes */}
          {notes.map((n, i) => <span key={n.t} className={`absolute bg-[#ffb9a8] px-[3%] py-[2.4%] text-[clamp(13px,1.35vw,19px)] font-semibold text-night ${T}`} style={{ left: `${n.x}%`, top: `${n.y}%`, transform: `rotate(${n.r}deg) scale(${at(1) ? 0 : 1})`, opacity: at(1) ? 0 : 1, transitionDelay: `${i * 50}ms` }}>{n.t}</span>)}
          {/* 2. sitemap */}
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" className={`absolute inset-0 size-full ${T}`} style={{ opacity: step === 1 ? 1 : 0 }}><path d="M200 90v50M70 190v-50h260v50M200 140v50" fill="none" stroke="#ff8a75" strokeWidth="2" strokeDasharray="640" strokeDashoffset={at(1) ? 0 : 640} style={{ transition: "stroke-dashoffset 1.2s .15s", vectorEffect: "non-scaling-stroke" }} /></svg>
          {[["Home", 38, 16], ["Shop", 5.5, 62], ["Story", 38, 62], ["Contact", 70.5, 62]].map(([l, x, y]) => <span key={l} className={`absolute grid h-[15%] w-[24%] place-items-center rounded-lg bg-white text-[clamp(13px,1.35vw,19px)] font-semibold text-night ${T}`} style={{ left: `${x}%`, top: `${y}%`, opacity: step === 1 ? 1 : 0, transform: step === 1 ? "none" : "scale(.6)" }}>{l}</span>)}
          {/* 3 to 6. the page itself */}
          <div className={`absolute inset-0 ${T}`} style={{ opacity: at(2) ? 1 : 0 }}>
            <div className={`absolute inset-x-[5%] top-[6%] flex items-center justify-between text-[clamp(13px,1.3vw,18px)] ${T}`}><span className="font-semibold tracking-[.2em]" style={{ fontFamily: "'Jost Variable'" }}>ORRIN</span><span className="flex gap-[1em]" style={{ fontFamily: "'Jost Variable'" }}><span>Shop</span><span>Bag</span></span></div>
            <p className={`absolute left-[5%] top-[24%] w-[46%] text-[clamp(24px,4.6vw,62px)] leading-[.94] ${T}`} style={{ fontFamily: "'Jost Variable'", fontWeight: 300, letterSpacing: "-.03em" }}>The only bag you carry</p>
            <span className={`absolute bottom-[9%] left-[5%] grid h-[13%] w-[30%] place-items-center rounded-full text-[clamp(13px,1.3vw,18px)] font-semibold text-white ${T}`} style={{ background: at(5) ? "#cf2208" : "#1b2430", transform: at(5) ? "scale(1.08)" : "none" }}>Add to bag</span>
            <div className={`absolute bottom-[3%] right-[2%] w-[54%] ${T}`} style={{ transform: at(3) ? "none" : "scale(.92)", filter: at(3) ? "none" : "grayscale(1) opacity(.55)" }}><CutPic slug="fashion" sizes="340px" className="w-full" /></div>
            {/* design guides */}
            <div className={`absolute inset-0 ${T}`} style={{ opacity: step === 2 ? 1 : 0, background: "repeating-linear-gradient(90deg,rgb(255 59 31/.1) 0 7%,transparent 7% 10%)" }} />
          </div>
        </div>
        {/* 4. code */}
        <pre aria-hidden className={`glass absolute -bottom-[7%] right-0 rounded-xl p-[3%] text-[clamp(13px,1.15vw,16px)] leading-relaxed text-white ${T}`} style={{ opacity: step === 3 ? 1 : 0, transform: step === 3 ? "none" : "translateY(40px)" }}>{"<Product\n  name=\"Aveline\"\n  onAdd={addToBag}\n/>"}</pre>
        {/* 5. devices */}
        {[{ w: "17%", r: "3%", b: "0%", a: "9/18", d: 0 }, { w: "30%", r: "24%", b: "-4%", a: "4/3", d: 90 }].map((d, i) => (
          <div key={i} className={`absolute overflow-hidden rounded-xl border-4 border-night bg-[#a9c3e0] shadow-2xl ${T}`} style={{ width: d.w, right: d.r, bottom: d.b, aspectRatio: d.a, opacity: step === 4 ? 1 : 0, transform: step === 4 ? "none" : "translateY(60px) scale(.8)", transitionDelay: `${d.d}ms` }}>
            <div className="flex size-full flex-col items-center justify-center"><CutPic slug="fashion" sizes="160px" className="w-[88%]" /><span className="h-[7%] w-[56%] rounded-full bg-[#1b2430]" /></div>
          </div>))}
        {/* 6. live */}
        <span className={`absolute -top-4 right-[5%] bg-signal-deep px-7 py-3 text-lg font-bold text-white ${T}`} style={{ clipPath: "polygon(14px 0,100% 0,calc(100% - 14px) 100%,0 100%)", opacity: at(5) ? 1 : 0, transform: at(5) ? "none" : "translateY(24px) scale(.7)" }}>Live</span>
      </div>
    </div>
  );
}
