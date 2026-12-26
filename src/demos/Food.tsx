"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HeroPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, Jump, StoreHeader, useCart, type Item } from "./kit";

const cans: (Item & { bg: string; ink: string; say: string })[] = [
  { id: "food:1", name: "Blood orange", note: "Six-pack", price: 18, img: 1, bg: "#ffab12", ink: "#7a1d05", say: "Deep, sunny, a bit dramatic." },
  { id: "food:2", name: "Yuzu lemon", note: "Six-pack", price: 18, img: 2, bg: "#ff8a3c", ink: "#4f1602", say: "Sour first. Then you want another." },
  { id: "food:3", name: "Pink grapefruit", note: "Six-pack", price: 18, img: 3, bg: "#ffc2b0", ink: "#8a1230", say: "Bitter in the way good things are." },
  { id: "food:4", name: "Lime and mint", note: "Six-pack", price: 18, img: 4, bg: "#cfe07a", ink: "#173f22", say: "Cold grass, warm evening." },
];
export default function Food({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  return <DemoShell project={project} cartLabel="Crate" style={{ ["--i" as string]: cans[i].ink, ["--panel" as string]: "#fff6e4", color: cans[i].ink, background: cans[i].bg, fontFamily: "'Rethink Sans Variable', Arial, sans-serif", fontWeight: 500 }}><Body project={project} i={i} setI={setI} /></DemoShell>;
}
const fat = { fontFamily: "'Bagel Fat One', 'Arial Black', sans-serif", fontWeight: 400 };
function Body({ project, i, setI }: { project: Project; i: number; setI: (n: number) => void }) {
  const { add } = useCart(), c = cans[i];
  const [pack, setPack] = useState<number[]>([0, 2]);
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-48px)] flex-col overflow-clip bg-[#ffab12] text-[#7a1d05]">
        <HeroPic slug="food" eager className="absolute inset-0 size-full translate-y-[20%] object-cover object-[50%_0%] [mask-image:linear-gradient(transparent,#000_14%)]" alt="Three cans of sparkling juice surrounded by oranges" />
        <StoreHeader name="pulpa" cartLabel="Crate" links={[{ label: "Flavours", to: "flavours" }, { label: "Mix a pack", to: "mix" }]} logoStyle={{ ...fat, fontSize: 40 }} />
        <motion.h1 initial={{ y: -60, scale: 0.9 }} animate={{ y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 9 }} className="gutter relative text-center text-[clamp(3.4rem,10vw,10.5rem)] leading-[.82]" style={fat}>Squeeze the day</motion.h1>
        <div className="relative mt-auto flex justify-center pb-10"><Jump to="mix" className="grid min-h-14 place-items-center rounded-full bg-[#7a1d05] px-9 text-lg font-bold text-white transition-transform hover:scale-105">Build your six-pack</Jump></div>
      </section>
      <section id="flavours" className="gutter mx-auto grid max-w-[1320px] items-center gap-10 py-20 md:grid-cols-2 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[40px]"><AnimatePresence initial={false}><motion.div key={i} className="absolute inset-0" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ type: "spring", stiffness: 90, damping: 17 }}><ProductPic slug="food" n={c.img} sizes="(min-width:768px) 45vw, 100vw" className="size-full object-cover" alt={`Can of ${c.name}`} /></motion.div></AnimatePresence></div>
        <div><h2 className="text-[clamp(3rem,6.6vw,6.4rem)] leading-[.88]" style={fat}>{c.name}</h2><p className="mt-5 text-2xl">{c.say}</p><p className="mt-2 text-lg">Whole fruit, sparkling water, nothing else.</p>
          <div role="group" aria-label="Flavours" className="mt-8 flex flex-wrap gap-2">{cans.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} className="min-h-12 rounded-full border-2 px-5 font-bold transition-colors" style={n === i ? { background: c.ink, color: "#fff", borderColor: c.ink } : { borderColor: "currentColor" }}>{x.name}</button>)}</div>
          <Btn onClick={() => add(c)} style={{ background: "#fff", color: c.ink }} className="mt-7 rounded-full text-lg font-bold">Add a six-pack, $18</Btn></div>
      </section>
      <section id="mix" className="bg-[#fff6e4] py-20 text-[#7a1d05] md:py-28"><div className="gutter mx-auto max-w-[1100px] text-center">
        <h2 className="text-[clamp(2.8rem,7vw,6.4rem)] leading-[.9]" style={fat}>Mix your own six</h2>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">{Array.from({ length: 6 }, (_, n) => (
          <button key={n} type="button" disabled={pack[n] === undefined} aria-label={pack[n] === undefined ? `Slot ${n + 1}, empty` : `Remove ${cans[pack[n]].name}`} onClick={() => setPack(pack.filter((_, k) => k !== n))} className="aspect-[4/5] overflow-hidden rounded-2xl border-2 border-dashed border-[#d63c0c]/50 enabled:border-solid enabled:border-transparent">
            <AnimatePresence>{pack[n] !== undefined && <motion.span className="block size-full" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}><ProductPic slug="food" n={cans[pack[n]].img} sizes="170px" className="size-full object-cover" /></motion.span>}</AnimatePresence></button>))}</div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">{cans.map((x, n) => <button key={x.id} type="button" disabled={pack.length > 5} onClick={() => setPack([...pack, n])} className="min-h-12 rounded-full px-5 font-bold transition-transform enabled:hover:scale-105 disabled:opacity-60" style={{ background: x.bg, color: x.ink }}>+ {x.name}</button>)}</div>
        <p aria-live="polite" className="mt-6 text-xl font-bold">{pack.length < 6 ? `${6 - pack.length} to go` : "That's a crate. Nice taste."}</p>
        {pack.length === 6 && <Btn className="mt-4 rounded-full text-lg font-bold" onClick={() => { add({ id: "food:mix" + [...pack].sort().join(""), name: "Mixed six-pack", note: [...new Set(pack)].map((n) => cans[n].name).join(", "), price: 20, img: cans[pack[0]].img }); setPack([]); }}>Add mixed pack, $20</Btn>}
      </div></section>
      <DemoFooter project={project} line="Sparkling juice, loud fruit" />
    </>
  );
}
