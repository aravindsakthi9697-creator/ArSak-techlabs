"use client";
import { site, whatsappLink } from "@/config/site";
import { services } from "@/data/content";
import { gsap, useGsap } from "@/lib/gsap";
import { A } from "@/lib/nav";
import { Mark } from "../ui/Mark";

export function Footer() {
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo(el.querySelector(".wordmark"), { fontStretch: "75%", skewX: -12 }, { fontStretch: "125%", skewX: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom bottom", scrub: 0.6 } });
  });
  return (
    <footer ref={ref} className="gutter overflow-clip bg-night pt-20">
      <div className="mx-auto grid max-w-[1240px] gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr_1fr]">
        <div className="grid content-start gap-5">
          <p className="max-w-[24ch] text-2xl font-medium leading-snug">Professional websites, built around your business.</p>
          <a href={`mailto:${site.email}`} className="link w-fit py-2 font-semibold text-[#ff8a75]">{site.email}</a>
        </div>
        <FootNav title="Explore" items={site.nav} />
        <FootNav title="Services" items={services.map((s) => ({ label: s.title, href: "/#services" }))} />
        <nav aria-label="Social">
          <h2 className="mb-3 font-semibold">Follow</h2>
          <ul>{[...site.social, { label: "WhatsApp", href: whatsappLink() }].map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="link inline-block py-1.5 text-dust hover:text-white">{s.label}</a></li>)}</ul>
        </nav>
      </div>
      <div aria-hidden className="mt-16 flex items-end justify-center gap-[2vw] pb-[2vw] leading-none">
        <Mark className="mb-[1.2vw] h-[24vw] shrink-0 text-signal md:h-[7.4vw]" />
        {/* Two lines on phones, one line from tablet up */}
        <span className="wordmark display text-[13vw] md:whitespace-nowrap md:text-[9.4vw]">{site.name}</span>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 py-6 text-[15px] text-dust">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <p>Stores in the 3D intro are design concepts.</p>
      </div>
    </footer>
  );
}
const FootNav = ({ title, items }: { title: string; items: readonly { label: string; href: string }[] }) => (
  <nav aria-label={title}>
    <h2 className="mb-3 font-semibold">{title}</h2>
    <ul>{items.map((n) => <li key={n.label}><A href={n.href} className="link inline-block py-1.5 text-dust hover:text-white">{n.label}</A></li>)}</ul>
  </nav>
);
