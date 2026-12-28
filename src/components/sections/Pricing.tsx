"use client";
import { packages } from "@/data/content";
import { A } from "@/lib/nav";
import { Arrow, Lines, Rise } from "../ui/Bits";

export function Pricing() {
  return (
    <section id="pricing" tabIndex={-1} className="bg-[#e9dfe1] text-night">
      <div className="gutter mx-auto max-w-[1400px] py-24 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8"><Lines lines={["Clear packages,", "clear prices"]} className="h-lg" /><p className="max-w-[38ch] text-ash">These are starting prices. Your final quote depends on what your project needs.</p></div>
        <Rise className="grid gap-3 lg:grid-cols-3">
          {packages.map((p, i) => {
            const main = i === 1;
            return (
              <article key={p.name} className={`flex flex-col rounded-[24px] p-7 md:p-9 ${main ? "on-signal bg-signal-deep text-white" : "bg-white"}`}>
                <h3 className="text-[1.45rem] font-semibold leading-tight" style={{ fontStretch: "114%", letterSpacing: "-.025em" }}>{p.name}</h3>
                <p className="mt-2">{p.fit}</p>
                <p className="mt-8"><span className="block font-medium">Starting from</span><span className="display block text-[clamp(3.4rem,5.4vw,5rem)]">{p.price}</span></p>
                <ul className="mb-9 mt-7">{p.features.map((f) => <li key={f} className={`border-t py-3 ${main ? "border-white/30" : "border-night/15"}`}>{f}</li>)}</ul>
                <A href="/#contact" className={`btn mt-auto w-fit ${main ? "btn-light" : "btn-ink"}`}>{p.cta} <Arrow /></A>
              </article>
            );
          })}
          <article className="flex flex-wrap items-center justify-between gap-8 rounded-[24px] bg-night p-7 text-white md:p-9 lg:col-span-3">
            <div><h3 className="display h-md">Need something more?</h3><p className="mt-3 max-w-[52ch] text-dust">If your project needs extra pages or features, tell us about it and we&apos;ll prepare a custom quote.</p></div>
            <A href="/#contact" className="btn btn-light">Get a custom quote <Arrow /></A>
          </article>
        </Rise>
      </div>
    </section>
  );
}
