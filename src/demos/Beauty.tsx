"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CutPic, HeroPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, Jump, money, StoreHeader, useCart, type Item } from "./kit";

const items: Item[] = [
  { id: "beauty:1", name: "Ondine", note: "Eau de parfum, 50 ml", price: 128, img: 1 },
  { id: "beauty:2", name: "Rouge Marée", note: "Satin lipstick", price: 42, img: 2 },
  { id: "beauty:3", name: "Crème de Nuit", note: "Night cream, 50 ml", price: 86, img: 3 },
  { id: "beauty:4", name: "Ondine Ambre", note: "Eau de parfum, 50 ml", price: 134, img: 4 },
];
const notes = [
  { k: "Top", when: "First ten minutes", a: "Blood orange, pink pepper", b: "Bright and a little sharp, like opening the shutters.", bg: "#f7cfae" },
  { k: "Heart", when: "The next three hours", a: "Damask rose, wet peony", b: "The scent settles close to the skin and turns to petals.", bg: "#f0b5b0" },
  { k: "Base", when: "Until tomorrow", a: "Amber, cedar, sea salt", b: "Warm and dry. This is the part a scarf remembers.", bg: "#d99a8e" },
];
export default function Beauty({ project }: { project: Project }) {
  return <DemoShell project={project} style={{ fontSize: 20 }}><Body project={project} /></DemoShell>;
}
function Body({ project }: { project: Project }) {
  const { add } = useCart();
  const [n, setN] = useState(1), x = notes[n];
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-48px)] flex-col overflow-clip bg-[#dfb6b3]">
        <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}><HeroPic slug="beauty" eager className="size-full translate-y-[19%] object-cover object-[50%_0%] [mask-image:linear-gradient(transparent,#000_16%)]" alt="Rose perfume bottle, lipstick and cream jar on pink plinths" /></motion.div>
        <StoreHeader name="Ondine" links={[{ label: "The scent", to: "scent" }, { label: "The ritual", to: "ritual" }]} logoStyle={{ fontWeight: 600, fontSize: 38 }} />
        <h1 className="gutter relative text-center text-[clamp(3.2rem,8.4vw,8.6rem)] font-medium leading-[.82] tracking-[-.04em]">Skin remembers</h1>
        <div className="relative mt-auto flex justify-center pb-10"><Jump to="scent" className="grid min-h-13 place-items-center rounded-full bg-[#7c1f33] px-8 py-3 font-semibold text-white">Discover the scent</Jump></div>
      </section>
      <motion.section id="scent" animate={{ backgroundColor: x.bg }} transition={{ duration: 1.2 }} className="overflow-clip"><div className="gutter mx-auto grid max-w-[1320px] items-center gap-6 py-16 md:grid-cols-2 md:py-24">
        <motion.div animate={{ rotate: (n - 1) * 7, y: (n - 1) * 14 }} transition={{ type: "spring", stiffness: 40, damping: 12 }}><CutPic slug="beauty" sizes="(min-width:768px) 45vw, 90vw" alt="" className="mx-auto w-full max-w-[600px] drop-shadow-[0_40px_30px_rgb(124_31_51/.28)]" /></motion.div>
        <div>
          <div role="group" aria-label="Scent notes" className="flex gap-7 border-b border-current/30">{notes.map((o, i) => <button key={o.k} type="button" aria-pressed={i === n} onClick={() => setN(i)} className={`relative min-h-14 text-3xl transition-opacity ${i === n ? "" : "opacity-75 hover:opacity-100"}`}>{o.k}{i === n && <motion.span layoutId="note" className="absolute inset-x-0 -bottom-px h-[3px] bg-current" />}</button>)}</div>
          <AnimatePresence mode="wait" initial={false}><motion.div key={n} aria-live="polite" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="min-h-[300px] pt-8">
            <p className="font-semibold">{x.when}</p><h2 className="mt-2 text-[clamp(2.6rem,4.8vw,4.8rem)] font-medium leading-[.95] tracking-[-.03em]">{x.a}</h2><p className="mt-5 max-w-[36ch] text-2xl">{x.b}</p></motion.div></AnimatePresence>
          <Btn onClick={() => add(items[0])} className="rounded-full font-semibold">Add Ondine, $128</Btn>
        </div></div>
      </motion.section>
      <section id="ritual" className="bg-[#fff7f5] py-20 md:py-28"><div className="gutter mx-auto max-w-[1320px]">
        <h2 className="text-center text-[clamp(2.8rem,6vw,5.6rem)] font-medium leading-none tracking-[-.03em]">The evening ritual</h2>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{items.map((p) => <article key={p.id} className="group text-center"><div className="overflow-hidden rounded-t-full"><ProductPic slug="beauty" n={p.img} sizes="(min-width:1024px) 25vw, 50vw" alt={`${p.name}, ${p.note}`} className="aspect-[3/4] w-full object-cover transition-transform duration-1000 group-hover:scale-105" /></div>
          <h3 className="mt-4 text-2xl font-semibold leading-tight">{p.name}</h3><p>{p.note}</p><button type="button" onClick={() => add(p)} className="min-h-11 font-semibold underline underline-offset-4">Add, {money(p.price)}</button></article>)}</div></div>
      </section>
      <section className="gutter bg-[#7c1f33] py-24 text-center text-white md:py-32"><p className="mx-auto max-w-[20ch] text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[1] tracking-[-.03em]">Keep the bottle. We refill it for as long as you wear it.</p></section>
      <div className="bg-[#fff7f5]"><DemoFooter project={project} line="Perfume and colour" /></div>
    </>
  );
}
