"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { A, useNav } from "@/lib/nav";
import { Mark } from "../ui/Mark";

export function Header() {
  const [open, setOpen] = useState(false);
  const { lock } = useNav();
  const btn = useRef<HTMLButtonElement>(null), menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    lock(true);
    menu.current?.querySelector("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key !== "Tab") return;
      const f = [btn.current!, ...menu.current!.querySelectorAll<HTMLElement>("a")];
      const i = f.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); lock(false); };
  }, [open, lock]);

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="fixed left-4 top-0 z-[70] -translate-y-full bg-white px-4 py-3 font-semibold text-night focus:translate-y-3">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-[60] px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="glass !bg-oxblood/85 mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full pl-6 pr-2">
          <A href="/#top" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-3 text-xl font-bold" style={{ fontStretch: "122%", letterSpacing: "-.03em" }}>
            <Mark className="h-6 text-signal" />{site.name}
          </A>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {site.nav.map((n) => <A key={n.href} href={n.href} className="link py-2.5 font-medium">{n.label}</A>)}
          </nav>
          <div className="flex items-center gap-2">
            <A href="/#contact" className="btn btn-light !min-h-12 max-sm:!hidden">Start a project</A>
            <button ref={btn} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="grid size-12 place-items-center rounded-full lg:hidden">
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden className="grid gap-[7px]">
                <span className={`block h-[2.5px] w-6 bg-white transition-transform duration-300 ${open ? "translate-y-[4.75px] rotate-45" : ""}`} />
                <span className={`block h-[2.5px] w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-[4.75px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={menu} className="fixed inset-0 z-50 flex flex-col justify-end overflow-y-auto bg-signal-deep px-6 pb-10 pt-28 on-signal"
            initial={{ clipPath: "polygon(120% 0, 120% 0, 100% 100%, 100% 100%)" }} animate={{ clipPath: "polygon(-20% 0, 120% 0, 100% 100%, -40% 100%)" }} exit={{ clipPath: "polygon(120% 0, 120% 0, 100% 100%, 100% 100%)" }} transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
            <nav aria-label="Mobile" className="grid gap-1">
              {[...site.nav, { label: "Start a project", href: "/#contact" }].map((n, i) => (
                <motion.div key={n.href} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
                  <A href={n.href} onClick={() => { lock(false); setOpen(false); }} className="display block py-2 text-[clamp(2rem,9.5vw,3.5rem)]">{n.label}</A>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
