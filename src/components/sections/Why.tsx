"use client";
import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { Lines, ProductPic, Rise } from "../ui/Bits";

const Cell = ({ title, body, children, className = "" }: { title: string; body: ReactNode; children: ReactNode; className?: string }) => (
  <article className={`flex flex-col justify-between gap-8 overflow-hidden rounded-[24px] p-6 md:p-8 ${className}`}>
    {children}
    <div><h3 className="text-[1.45rem] font-semibold leading-tight" style={{ fontStretch: "114%", letterSpacing: "-.025em" }}>{title}</h3><p className="mt-2 max-w-[46ch] opacity-90">{body}</p></div>
  </article>
);

export function Why() {
  return (
    <section id="why" tabIndex={-1} className="bg-paper text-night">
      <div className="gutter mx-auto max-w-[1400px] py-24 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8"><Lines lines={["Don't take our", "word for it"]} className="h-lg" /><p className="max-w-[36ch] text-ash">Seven reasons to work with us, and you can try most of them right here.</p></div>
        <Rise className="grid gap-3 md:grid-cols-6">
          <Responsive />
          <Speed />
          <Cell title="Unique custom designs" body="Six of our design concepts, each with its own personality. Your brand gets the same treatment." className="bg-white md:col-span-3">
            <ul className="grid grid-cols-3 gap-2">{projects.map((p) => <li key={p.slug} className="grid h-24 place-items-center rounded-xl text-[clamp(1.15rem,2vw,1.8rem)] leading-none" style={{ background: p.colors.ground, color: p.colors.ink, fontFamily: p.font.css }}>{p.name}</li>)}</ul>
          </Cell>
          <Letters />
          <Cell title="User-focused design" body="Clear labels, strong contrast and full keyboard support. Press Tab on this page to try it." className="bg-white md:col-span-2">
            <div aria-hidden className="grid place-items-center py-6"><div className="flex gap-2">{["Tab", "Enter", "Esc"].map((k) => <kbd key={k} className="grid h-14 min-w-14 place-items-center rounded-xl border border-night/20 border-b-4 bg-paper px-4 font-sans font-semibold">{k}</kbd>)}</div></div>
          </Cell>
          <Cell title="SEO-friendly structure" body="Clean headings, page descriptions and structured data that help search engines understand your site." className="bg-white md:col-span-2">
            <div className="rounded-xl bg-paper p-5"><p className="text-[15px] text-ash">{site.url.replace("https://", "")}</p><p className="mt-1 text-lg font-semibold leading-snug text-[#1a3fb0]">{site.name}: professional websites and online stores</p><p className="mt-1 line-clamp-2 text-[15px]">{site.description}</p></div>
          </Cell>
          <Scale />
        </Rise>
      </div>
    </section>
  );
}

function Responsive() {
  const [w, setW] = useState(72);
  return (
    <Cell title="Responsive development" body="Drag the handle. The layout rebuilds itself for the space it has." className="bg-[#a9c3e0] md:col-span-4">
      <div>
        <div className="mini h-[300px] overflow-hidden rounded-xl bg-white p-3 shadow-xl" style={{ width: `${w}%` }}>
          <div className="mini-grid h-full">
            <div className="mini-hero relative overflow-hidden rounded-lg"><ProductPic slug="fashion" n={1} sizes="400px" className="absolute inset-0 size-full object-cover" /></div>
            {[2, 3, 4, 1].map((n) => <div key={n} className="relative min-h-[70px] overflow-hidden rounded-lg"><ProductPic slug="fashion" n={n} sizes="200px" className="absolute inset-0 size-full object-cover" /></div>)}
          </div>
        </div>
        <input id="why-width" type="range" min={36} max={100} value={w} onChange={(e) => setW(+e.target.value)} className="slider mt-3" aria-label="Preview width" />
      </div>
    </Cell>
  );
}

function Speed() {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const read = () => {
      const t = performance.getEntriesByName("first-contentful-paint")[0]?.startTime;
      if (t) setMs(t);
    };
    read();
    const id = setTimeout(read, 1500);
    return () => clearTimeout(id);
  }, []);
  return (
    <Cell title="Fast-loading websites" body={ms ? "That is when this site first appeared on your device, measured just now. The 3D loads after the words do." : "Words appear first, 3D loads after, and images wait until you need them."} className="on-signal bg-signal-deep text-white md:col-span-2">
      <p className="display text-[clamp(3.6rem,7vw,6rem)]" aria-live="off">{ms ? (ms / 1000).toFixed(1) : "Fast"}{ms && <span className="ml-2 text-2xl tracking-normal">seconds</span>}</p>
    </Cell>
  );
}

function Letters() {
  const word = "Motion";
  const move = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.querySelectorAll<HTMLElement>("[data-l]").forEach((l) => {
      const r = l.getBoundingClientRect(), k = Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / 170);
      l.style.fontWeight = String(300 + k * 600); l.style.fontStretch = `${76 + k * 49}%`; l.style.transform = `skewX(${-k * 14}deg)`;
    });
  };
  return (
    <Cell title="Modern animations" body="Motion that guides the eye and brings your brand to life. Run your cursor across the word." className="bg-night text-white md:col-span-3">
      <p aria-hidden onPointerMove={move} className="flex h-full min-h-36 cursor-default touch-pan-y select-none items-center text-[clamp(4rem,8.4vw,8rem)] leading-none">
        {[...word].map((l, i) => <span key={i} data-l className="inline-block transition-all duration-300 ease-out" style={{ fontWeight: 300 + i * 100, fontStretch: `${76 + i * 9}%`, letterSpacing: "-.03em" }}>{l}</span>)}
      </p>
    </Cell>
  );
}

function Scale() {
  const [n, setN] = useState(1);
  const sizes = [6, 24, 96], count = sizes[n];
  return (
    <Cell title="Scalable solutions" body="Built from reusable parts, so your website can grow along with your business." className="bg-white md:col-span-2">
      <div>
        <div className="grid h-32 content-start gap-[3px]" style={{ gridTemplateColumns: `repeat(${[6, 12, 24][n]}, 1fr)` }} aria-hidden>{Array.from({ length: count }, (_, i) => <span key={i} className="block aspect-square rounded-[3px]" style={{ background: projects[(i * 5) % 6].colors.ground }} />)}</div>
        <div className="mt-4 flex gap-2" role="group" aria-label="Catalogue size">{sizes.map((s, i) => <button key={s} type="button" aria-pressed={i === n} onClick={() => setN(i)} className={`min-h-11 flex-1 rounded-full font-semibold transition-colors ${i === n ? "bg-night text-white" : "bg-paper"}`}><span className="sr-only">Show </span>{s}<span className="sr-only"> products</span></button>)}</div>
      </div>
    </Cell>
  );
}
