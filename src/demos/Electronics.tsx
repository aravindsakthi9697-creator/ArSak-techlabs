"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CutPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, Jump, money, StoreHeader, useCart, type Item } from "./kit";

type Gear = Item & { kind: string; hours: number };
const gear: Gear[] = [
  { id: "electronics:1", name: "Halcyn One", note: "Over-ear, graphite", price: 349, img: 1, kind: "Headphones", hours: 42 },
  { id: "electronics:2", name: "Halcyn One Light", note: "Over-ear, chalk", price: 349, img: 2, kind: "Headphones", hours: 42 },
  { id: "electronics:3", name: "Halcyn Room", note: "Wireless speaker", price: 279, img: 3, kind: "Speakers", hours: 24 },
  { id: "electronics:4", name: "Halcyn Pocket", note: "Earbuds with case", price: 189, img: 4, kind: "Earbuds", hours: 30 },
];
const kinds = ["Everything", "Headphones", "Speakers", "Earbuds"];
export default function Electronics({ project }: { project: Project }) {
  return <DemoShell project={project} cartLabel="Cart" style={{ ["--panel" as string]: "#fff" }}><Body project={project} /></DemoShell>;
}
function Body({ project }: { project: Project }) {
  const { add } = useCart();
  const [kind, setKind] = useState(kinds[0]);
  const list = gear.filter((g) => kind === kinds[0] || g.kind === kind);
  return (
    <>
      <StoreHeader name="halcyn" cartLabel="Cart" links={[{ label: "Range", to: "range" }, { label: "Battery", to: "battery" }]} logoStyle={{ fontWeight: 800, letterSpacing: "-.05em" }} />
      <section className="gutter relative mx-auto grid min-h-[calc(100svh-128px)] max-w-[1480px] items-center overflow-clip pb-10 md:grid-cols-[1fr_1.15fr_.55fr] md:gap-8">
        <div className="relative z-10 max-md:order-2">
          <h1 className="text-[clamp(3.2rem,7vw,7rem)] font-extrabold leading-[.86] tracking-[-.055em]">Hear the room go quiet.</h1>
          <p className="mt-6 max-w-[34ch] text-lg">Halcyn One measures the noise around you 48,000 times a second and cancels it before it lands.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5"><Btn onClick={() => add(gear[0])} className="rounded-full font-bold">Add to cart, $349</Btn><Jump to="range" className="link py-2 font-bold">See the range</Jump></div>
        </div>
        <motion.div initial={{ scale: 0.8, rotate: -10, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="relative max-md:-my-4">
          <CutPic slug="electronics" eager sizes="(min-width:768px) 50vw, 100vw" alt="Graphite over-ear headphones with a yellow ring" className="w-full drop-shadow-[0_40px_30px_rgb(120_90_0/.35)]" />
        </motion.div>
        <dl className="grid gap-5 max-md:order-3 max-md:mt-8 max-md:grid-cols-3">
          {[["42 h", "battery"], ["248 g", "on your head"], ["40 mm", "drivers"]].map(([a, b]) => <div key={b} className="border-t-2 border-current pt-3"><dt className="sr-only">{b}</dt><dd><span className="block text-[clamp(1.7rem,3vw,3rem)] font-extrabold leading-none tracking-[-.04em]">{a}</span>{b}</dd></div>)}
        </dl>
      </section>
      <section id="range" className="bg-white py-20 md:py-28"><div className="gutter mx-auto max-w-[1480px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><h2 className="text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold leading-none tracking-[-.05em]">The range</h2>
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">{kinds.map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className="min-h-11 rounded-full px-5 font-semibold transition-colors" style={k === kind ? { background: "var(--i)", color: "var(--g)" } : { background: "#eceded" }}>{k}</button>)}</div></div>
        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><AnimatePresence mode="popLayout" initial={false}>{list.map((g) => (
          <motion.li layout key={g.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }} className="overflow-hidden rounded-3xl bg-[#eceded]">
            <ProductPic slug="electronics" n={g.img} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" alt={`${g.name}, ${g.note}`} className="aspect-square w-full object-cover" />
            <div className="p-5"><h3 className="text-xl font-bold tracking-[-.02em]">{g.name}</h3><p>{g.note}</p><div className="mt-4 flex items-center justify-between"><strong className="text-lg">{money(g.price)}</strong><Btn aria-label={`Add ${g.name}`} onClick={() => add(g)} className="!px-5 rounded-full font-bold">Add</Btn></div></div>
          </motion.li>))}</AnimatePresence></motion.ul></div>
      </section>
      <section id="battery" className="bg-[#141517] py-20 text-white md:py-28"><div className="gutter mx-auto max-w-[1480px]">
        <h2 className="max-w-[14ch] text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold leading-[.95] tracking-[-.05em]">Hours between charges</h2>
        <ul className="mt-12 grid gap-6">{[gear[0], gear[3], gear[2]].map((g) => (
          <li key={g.id}><div className="mb-2 flex justify-between text-lg"><span>{g.name}</span><strong>{g.hours} hours</strong></div>
            <div className="h-10 rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-[#ffd400]" style={{ width: `${(g.hours / 42) * 100}%`, originX: 0 }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} /></div></li>))}
        </ul></div>
      </section>
      <div className="bg-white"><DemoFooter project={project} line="Quiet, engineered" /></div>
    </>
  );
}
