"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HeroPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, Jump, money, StoreHeader, useCart } from "./kit";

const refs = [
  { n: 1, name: "Midnight", ref: "M36.01", price: 8900, spec: "Steel case, steel bracelet", bg: "#1a2029", dial: "#1c2c4a" },
  { n: 2, name: "Claret", ref: "M36.02", price: 8400, spec: "Steel case, espresso strap", bg: "#2a1518", dial: "#6d1220" },
  { n: 3, name: "Ivory", ref: "M36.03", price: 14200, spec: "Gold case, chestnut strap", bg: "#3a3028", dial: "#e9e6df" },
  { n: 4, name: "Cedar", ref: "M36.04", price: 8900, spec: "Steel case, steel bracelet", bg: "#152422", dial: "#0e3b36" },
];
export default function Watch({ project }: { project: Project }) {
  const [i, setI] = useState(0), [asked, setAsked] = useState(false), r = refs[i];
  const quiet = { background: "transparent", color: "inherit", boxShadow: "inset 0 0 0 1px currentColor" };
  return (
    <DemoShell project={project}>
      <section className="relative flex min-h-[calc(100svh-48px)] flex-col overflow-clip">
        <motion.div className="absolute inset-0 max-md:bottom-[34%]" initial={{ scale: 1.18, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}><HeroPic slug="watch" eager className="size-full object-cover object-[76%_50%] max-md:[mask-image:linear-gradient(#000_70%,transparent)]" alt="Steel watch with a midnight dial, lit from one side" /></motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#10141c]/60 via-transparent to-transparent md:bg-gradient-to-r md:from-[#10141c]/90 md:via-[#10141c]/20" />
        <StoreHeader name="MERIDIEM" cartLabel="Selection" links={[{ label: "Dials", to: "dials" }, { label: "Movement", to: "movement" }]} logoStyle={{ letterSpacing: ".14em", fontSize: 26 }} />
        <div className="gutter relative mt-auto pb-12 md:my-auto md:pb-20"><h1 className="max-w-[9ch] text-[clamp(3rem,7vw,7.2rem)] leading-[.98] tracking-[-.02em]">Noon, held still</h1><p className="mt-6 max-w-[36ch] text-lg">The Meridiem 36. An automatic watch with three hands, one date and nothing to prove.</p><Jump to="dials" className="mt-8 inline-grid min-h-13 place-items-center border border-[#d8a86a] px-8 py-3 text-[#f0c88f] transition-colors hover:bg-[#d8a86a] hover:text-[#10141c]">Choose a dial</Jump></div>
      </section>
      <motion.section id="dials" animate={{ backgroundColor: r.bg }} transition={{ duration: 0.9 }} initial={false}><div className="mx-auto grid max-w-[1500px] md:min-h-[860px] md:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto"><AnimatePresence initial={false}><motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}><ProductPic slug="watch" n={r.n} sizes="(min-width:768px) 55vw, 100vw" className="size-full object-cover" alt={`Meridiem 36 ${r.name}, ${r.spec}`} /></motion.div></AnimatePresence></div>
        <div className="flex flex-col justify-center px-[max(20px,5vw)] py-16"><p>Reference {r.ref}</p><h2 className="mt-2 text-[clamp(3rem,6vw,6rem)] leading-none">{r.name}</h2><p className="mt-5 text-lg">{r.spec}, 36 mm</p><p className="mt-2 text-2xl text-[#f0c88f]">{money(r.price)}</p>
          <div role="group" aria-label="Dial" className="mt-10 flex gap-4">{refs.map((x, n) => <button key={x.ref} type="button" aria-pressed={n === i} aria-label={x.name} onClick={() => { setI(n); setAsked(false); }} className="grid size-14 place-items-center rounded-full border transition-colors" style={{ borderColor: n === i ? "#d8a86a" : "transparent" }}><span className="size-11 rounded-full border border-white/40" style={{ background: x.dial }} /></button>)}</div>
          <div className="mt-10 flex min-h-14 flex-wrap items-center gap-4">{asked ? <p role="status" className="max-w-[40ch]">In a live store this opens the boutique calendar with {r.name} already chosen. Meridiem is a concept, so nothing was sent.</p> : <Btn onClick={() => setAsked(true)}>Request a private viewing</Btn>}{!asked && <Compare i={i} style={quiet} />}</div></div></div>
      </motion.section>
      <section id="movement" className="gutter py-24 md:py-36"><div className="mx-auto max-w-[1320px]"><h2 className="max-w-[16ch] text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[1.02]">Seventy hours of patience, wound by your wrist</h2>
        <dl className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">{[["70 h", "power reserve"], ["4 Hz", "beat rate"], ["100 m", "water resistance"], ["36 mm", "case width"]].map(([a, b]) => <div key={b} className="flex flex-col-reverse justify-end border-t border-[#d8a86a]/60 pt-5"><dt>{b}</dt><dd className="text-[clamp(2.4rem,4.4vw,4.2rem)] leading-tight text-[#f0c88f]">{a}</dd></div>)}</dl></div>
      </section>
      <DemoFooter project={project} line="Automatic watches" />
    </DemoShell>
  );
}
function Compare({ i, style }: { i: number; style: React.CSSProperties }) {
  const { add } = useCart(), r = refs[i];
  return <Btn style={style} onClick={() => add({ id: `watch:${r.n}`, name: `Meridiem 36 ${r.name}`, note: r.spec, price: r.price, img: r.n })}>Save to selection</Btn>;
}
