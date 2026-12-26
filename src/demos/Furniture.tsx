"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HeroPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, money, StoreHeader, useCart, type Item } from "./kit";

const items: (Item & { story: string })[] = [
  { id: "furniture:1", name: "Skal lounge chair", note: "Cobalt bouclé, walnut", price: 1840, img: 1, story: "A single curved shell wraps the sitter from arm to arm. The seat is sprung, not foamed, so it keeps its shape." },
  { id: "furniture:3", name: "Sopp table lamp", note: "Lacquered steel", price: 320, img: 3, story: "One dome, one stem, one warm bulb. The dimmer is the base: turn it and the light follows." },
  { id: "furniture:4", name: "Pilar side table", note: "Travertine", price: 690, img: 4, story: "Turned from one block of stone. No two have the same veins, and we will photograph yours before it ships." },
  { id: "furniture:2", name: "Skal in oat", note: "Oat bouclé, walnut", price: 1840, img: 2, story: "The same chair in undyed wool. It softens with use and can be re-covered whenever you like." },
];
const spots = [{ x: 47, y: 55, i: 0 }, { x: 15, y: 32, i: 1 }, { x: 82, y: 61, i: 2 }];
export default function Furniture({ project }: { project: Project }) {
  return <DemoShell project={project} style={{ ["--panel" as string]: "#6d2a11" }}><Body project={project} /></DemoShell>;
}
function Body({ project }: { project: Project }) {
  const { add } = useCart();
  const [s, setS] = useState(0), it = items[spots[s].i];
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-48px)] flex-col">
        <div className="absolute inset-0 overflow-clip max-md:bottom-[230px]">
          <div className="absolute left-1/2 top-1/2 aspect-[1680/1050] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 max-md:min-w-0">
            <HeroPic slug="furniture" eager className="absolute inset-0 size-full object-cover" alt="Terracotta room with a cobalt lounge chair, a stone side table and a lamp" />
            {spots.map((h, n) => (
              <button key={n} type="button" aria-pressed={n === s} aria-label={`Show ${items[h.i].name}`} onClick={() => setS(n)} style={{ left: `${h.x}%`, top: `${h.y}%` }} className={`absolute z-10 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#fff3ea] transition-colors ${n === s ? "bg-[#fff3ea]" : "bg-[#6d2a11]/50 hover:bg-[#6d2a11]"}`}><span className={`size-3 rounded-full ${n === s ? "bg-[#b5512b]" : "bg-[#fff3ea]"}`} /></button>))}
          </div>
        </div>
        <StoreHeader name="Holm" cartLabel="Basket" links={[{ label: "Pieces", to: "pieces" }, { label: "Materials", to: "materials" }]} />
        <h1 className="gutter pointer-events-none relative z-10 text-[clamp(3rem,7.6vw,7.8rem)] md:text-right leading-[.95] tracking-[-.03em]">Rooms that stay</h1>
        <div className="gutter relative z-10 mt-auto flex justify-end pb-6 md:pb-10">
          <AnimatePresence mode="wait" initial={false}><motion.div key={s} aria-live="polite" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="w-full bg-[#fff3ea] p-6 text-[#4d1c0a] md:max-w-[360px]">
            <h2 className="text-2xl leading-tight">{it.name}</h2><p className="mt-1">{it.note}</p><div className="mt-5 flex items-center justify-between"><span className="text-2xl">{money(it.price)}</span><Btn onClick={() => add(it)} style={{ background: "#b5512b", color: "#fff" }}>Add to basket</Btn></div>
          </motion.div></AnimatePresence>
        </div>
      </section>
      <section id="pieces" className="bg-[#fff3ea] text-[#4d1c0a]"><div className="gutter mx-auto grid max-w-[1320px] gap-x-[6vw] gap-y-16 py-20 md:grid-cols-2 md:py-32">
        <h2 className="max-w-[14ch] text-[clamp(2.4rem,5vw,4.8rem)] leading-none tracking-[-.02em] md:col-span-2">Four pieces, made to be kept</h2>
        {items.map((x) => <article key={x.id}><ProductPic slug="furniture" n={x.img} sizes="(min-width:768px) 45vw, 100vw" alt={`${x.name}, ${x.note}`} className="aspect-[4/5] w-full object-cover" />
          <div className="mt-5 flex justify-between gap-4 text-2xl"><h3>{x.name}</h3><p>{money(x.price)}</p></div><p className="mt-2 max-w-[48ch]">{x.story}</p><button type="button" onClick={() => add(x)} className="mt-2 min-h-11 underline underline-offset-4">Add to basket</button></article>)}
      </div></section>
      <section id="materials" className="gutter bg-[#24459c] py-24 text-white md:py-36"><div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-3">
        {[["Wool bouclé", "Woven thick, so it hides wear and invites touch."], ["Oiled walnut", "Finished with oil, not lacquer. Marks can be rubbed out."], ["Travertine", "Filled and honed by hand, sealed against red wine."]].map(([a, b]) => <div key={a} className="border-t border-white/40 pt-5"><h2 className="text-4xl">{a}</h2><p className="mt-3 max-w-[32ch] text-lg">{b}</p></div>)}
      </div></section>
      <DemoFooter project={project} line="Furniture for a long time" />
    </>
  );
}
