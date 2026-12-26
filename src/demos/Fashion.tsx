"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HeroPic, ProductPic } from "@/components/ui/Bits";
import type { Project } from "@/data/projects";
import { Btn, DemoFooter, DemoShell, Jump, money, StoreHeader, useCart, type Item } from "./kit";

const bags: (Item & { bg: string; sw: string })[] = [
  { id: "fashion:1", name: "Aveline, cognac", note: "Pebbled calf leather", price: 1290, img: 1, bg: "#b9cee6", sw: "#c4541d" },
  { id: "fashion:2", name: "Aveline, bordeaux", note: "Pebbled calf leather", price: 1290, img: 2, bg: "#dcc3c7", sw: "#5a1220" },
  { id: "fashion:3", name: "Aveline, ivory", note: "Grained leather, steel clasp", price: 1340, img: 3, bg: "#cdd2c0", sw: "#efe6d8" },
  { id: "fashion:4", name: "Aveline, black", note: "Smooth calf leather", price: 1290, img: 4, bg: "#d9d6d2", sw: "#17171a" },
];
export default function Fashion({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  return <DemoShell project={project} style={{ background: bags[i].bg }}><Body project={project} i={i} setI={setI} /></DemoShell>;
}
function Body({ project, i, setI }: { project: Project; i: number; setI: (n: number) => void }) {
  const { add } = useCart(), b = bags[i];
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-48px)] flex-col overflow-clip bg-[#a9c3e0]">
        <HeroPic slug="fashion" eager className="absolute inset-0 size-full object-cover object-[50%_60%] max-md:bottom-auto max-md:h-[64%] max-md:[mask-image:linear-gradient(#000_82%,transparent)]" alt="Cognac leather top-handle bag on a powder blue plinth" />
        <StoreHeader name="ORRIN" links={[{ label: "Leathers", to: "leathers" }, { label: "Collection", to: "collection" }, { label: "Atelier", to: "atelier" }]} logoStyle={{ letterSpacing: ".32em", marginRight: "-.32em" }} />
        <div className="gutter relative z-10 mt-auto flex flex-wrap items-end justify-between gap-6 pb-10 md:pb-14">
          <h1 className="max-w-[8ch] text-[clamp(3rem,7.4vw,7.4rem)] font-light leading-[.92] tracking-[-.03em]">The only bag you carry</h1>
          <div className="grid max-w-[30ch] gap-4"><p>One shape, cut from a single hide and stitched by one pair of hands.</p><Jump to="leathers" className="link w-fit py-2 font-medium">Choose your leather</Jump></div>
        </div>
      </section>
      <section id="leathers" className="gutter mx-auto grid max-w-[1400px] items-center gap-10 py-20 md:grid-cols-[1.1fr_1fr] md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div key={i} className="absolute inset-0" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>
              <ProductPic slug="fashion" n={b.img} sizes="(min-width:768px) 50vw, 100vw" className="size-full object-cover" alt={b.name} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="md:pl-[4vw]">
          <h2 className="text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-none tracking-[-.02em]">{b.name}</h2>
          <p className="mt-4 text-2xl">{money(b.price)}</p>
          <p className="mt-6 max-w-[42ch]">{b.note}, suede lining and a turning clasp. 26 cm wide, with room for the day and nothing you will not use.</p>
          <fieldset className="mt-8"><legend className="mb-3 font-medium">Leather</legend>
            <div className="flex gap-3">{bags.map((x, n) => (
              <button key={x.id} type="button" aria-pressed={n === i} aria-label={x.name.split(", ")[1]} onClick={() => setI(n)} className="grid size-14 place-items-center rounded-full border transition-colors" style={{ borderColor: n === i ? "var(--i)" : "transparent" }}><span className="size-10 rounded-full" style={{ background: x.sw }} /></button>))}
            </div>
          </fieldset>
          <Btn onClick={() => add(b)} className="mt-8">Add to bag</Btn>
        </div>
      </section>
      <section id="collection" className="bg-white py-20 md:py-28"><div className="gutter mx-auto max-w-[1400px]">
        <h2 className="mb-10 text-[clamp(2.2rem,4vw,3.8rem)] font-light tracking-[-.02em]">The collection</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{bags.map((x, n) => (
          <article key={x.id} className={`group ${n % 2 ? "md:mt-20" : ""}`}><div className="overflow-hidden"><ProductPic slug="fashion" n={x.img} sizes="(min-width:768px) 25vw, 50vw" alt={x.name} className="aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <h3 className="mt-4 font-medium">{x.name}</h3><p>{money(x.price)}</p><button type="button" onClick={() => add(x)} className="min-h-11 underline underline-offset-4">Add to bag</button></article>))}
        </div></div>
      </section>
      <section id="atelier" className="gutter grid gap-8 bg-[#1b2430] py-24 text-white md:grid-cols-2 md:py-36">
        <h2 className="text-[clamp(2.4rem,5vw,5rem)] font-light leading-[.98] tracking-[-.02em]">Fourteen hours, one maker</h2>
        <p className="max-w-[46ch] self-end text-lg">The leather is cut, painted at the edge and saddle-stitched by the same person. Their initials are pressed under the clasp. When the handle wears, send it back and we will renew it.</p>
      </section>
      <DemoFooter project={project} line="Leather goods, made slowly" />
    </>
  );
}
