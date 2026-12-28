"use client";
import type { ReactNode } from "react";
import { customRequest, services } from "@/data/content";
import { A } from "@/lib/nav";
import { Arrow, Lines, Rise } from "../ui/Bits";

/** Small diagrams of the thing being delivered. They move on hover (see .service in globals.css). */
const art: Record<string, ReactNode> = {
  design: <><path d="M14 62 34 10h32L46 62Z" /><path className="right" d="M40 62 60 10h32L72 62Z" fill="currentColor" stroke="none" opacity=".9" /></>,
  commerce: <><path d="M22 28h56l6 38H16Z" /><path className="up" d="M36 34v-10a14 14 0 0 1 28 0v10" /></>,
  shopify: <><rect className="up" x="16" y="8" width="68" height="14" rx="3" fill="currentColor" stroke="none" /><rect x="16" y="28" width="68" height="18" rx="3" /><rect className="down" x="16" y="52" width="68" height="14" rx="3" /></>,
  business: <><path d="M16 66V26h28v40M44 66V10h38v56M10 66h80" /><path className="up" d="M54 22h6M68 22h6M54 34h6M68 34h6M54 46h6M68 46h6M26 38h8M26 50h8" /></>,
  landing: <><rect x="28" y="6" width="44" height="60" rx="4" /><path d="M36 18h28M36 26h18" /><rect className="grow" x="38" y="46" width="24" height="10" rx="5" fill="currentColor" stroke="none" /></>,
  redesign: <><path className="turn" d="M50 12a24 24 0 1 1-22 14M28 10v16h16" /><circle className="pop" cx="50" cy="36" r="6" fill="currentColor" stroke="none" /></>,
  custom: <><rect className="left" x="12" y="14" width="30" height="20" rx="3" /><rect className="right" x="58" y="8" width="30" height="20" rx="3" fill="currentColor" stroke="none" /><rect className="right" x="58" y="42" width="30" height="20" rx="3" /><path d="M42 24h8V18h8M50 24v28h8" /></>,
  promo: <><path d="M10 38h20l8-22 14 42 10-28 6 8h22" /><circle className="pop" cx="90" cy="38" r="4" fill="currentColor" stroke="none" /></>,
};

export function Services() {
  return (
    <section id="services" tabIndex={-1} className="bg-[#e9dfe1] text-night">
      <div className="gutter mx-auto max-w-[1400px] py-24 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8"><Lines lines={["What we can", "build for you"]} className="h-lg" /><p className="max-w-[38ch] text-ash">From a single promotional page to a complete online store, choose the website that fits your business.</p></div>
        <Rise className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[...services, customRequest].map((s) => (
            <A key={s.id} href="/#contact" data-cursor="Ask about this" className="service flex min-h-[320px] flex-col p-7">
              <svg viewBox="0 0 100 74" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-[88px] w-fit overflow-visible">{art[s.id]}</svg>
              <h3 className="mt-auto pt-10 text-[1.4rem] font-semibold leading-[1.12]" style={{ fontStretch: "114%", letterSpacing: "-.025em" }}>{s.title}</h3>
              <p className="mt-3">{s.body}</p>
              <span className="mt-4 size-4" aria-hidden><Arrow /></span>
            </A>
          ))}
        </Rise>
      </div>
    </section>
  );
}
