"use client";
import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { site } from "@/config/site";
import type { Project } from "@/data/projects";
import { A } from "@/lib/nav";
import { ProductPic } from "@/components/ui/Bits";

export type Item = { id: string; name: string; note: string; price: number; img: number };
type Line = Item & { qty: number };
type Cart = { lines: Line[]; count: number; total: number; add: (i: Item, qty?: number) => void; set: (id: string, qty: number) => void; open: boolean; setOpen: (o: boolean) => void };
const CartCtx = createContext<Cart | null>(null);
export const useCart = () => useContext(CartCtx)!;
export const money = (n: number) => "$" + n.toLocaleString("en-US");

/** Every demo runs inside this shell: a theme, a working bag, and a clear concept label. */
export function DemoShell({ project: p, children, style, cartLabel = "Bag" }: { project: Project; children: ReactNode; style?: CSSProperties; cartLabel?: string }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const cart = useMemo<Cart>(() => ({
    lines, open, setOpen,
    count: lines.reduce((n, l) => n + l.qty, 0),
    total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    add: (i, qty = 1) => { setLines((c) => (c.some((l) => l.id === i.id) ? c.map((l) => (l.id === i.id ? { ...l, qty: l.qty + qty } : l)) : [...c, { ...i, qty }])); setOpen(true); },
    set: (id, qty) => setLines((c) => (qty < 1 ? c.filter((l) => l.id !== id) : c.map((l) => (l.id === id ? { ...l, qty } : l)))),
  }), [lines, open]);
  const vars = { "--g": p.colors.ground, "--i": p.colors.ink, "--a": p.colors.accent, "--oa": p.colors.onAccent, "--s": p.colors.soft, background: p.colors.ground, color: p.colors.ink, fontFamily: p.font.css, colorScheme: p.slug === "watch" ? "dark" : "light", ...style } as CSSProperties;
  return (
    <CartCtx.Provider value={cart}>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 bg-night px-4 py-1 text-[15px] sm:px-6">
        <A href="/#work" className="link py-2 font-semibold">← Back to {site.name}</A>
        <span className="text-dust max-sm:hidden">{p.name} is a fictional concept project</span>
        <A href="/#contact" className="link py-2 font-semibold text-[#ff8a75]">Build one like this</A>
      </div>
      <main id="main" tabIndex={-1} style={vars} className="relative overflow-x-clip outline-none transition-colors duration-700">
        {children}
        <Drawer label={cartLabel} />
      </main>
    </CartCtx.Provider>
  );
}

export function StoreHeader({ name, links, cartLabel = "Bag", className = "", logoStyle }: { name: string; links: { label: string; to: string }[]; cartLabel?: string; className?: string; logoStyle?: CSSProperties }) {
  const c = useCart();
  return (
    <header className={`gutter relative z-20 flex h-20 items-center justify-between gap-4 ${className}`}>
      <nav aria-label="Store" className="flex flex-1 gap-6 max-md:hidden">{links.map((l) => <Jump key={l.to} to={l.to} className="link py-2">{l.label}</Jump>)}</nav>
      <p className="text-3xl leading-none" style={logoStyle}>{name}</p>
      <div className="flex flex-1 justify-end"><button type="button" onClick={() => c.setOpen(true)} className="link min-h-11 py-2">{cartLabel} ({c.count})</button></div>
    </header>
  );
}
/** In-page jump that keeps the page's address clean. */
export const Jump = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); document.getElementById(to)?.scrollIntoView({ behavior: "smooth" }); }}>{children}</a>
);

export const Btn = ({ children, onClick, className = "", style, ...r }: { children: ReactNode; onClick?: () => void; className?: string; style?: CSSProperties; "aria-label"?: string }) => (
  <button type="button" onClick={onClick} style={{ background: "var(--a)", color: "var(--oa)", ...style }} className={`min-h-12 px-7 font-medium transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 ${className}`} {...r}>{children}</button>
);

export function DemoFooter({ project: p, line }: { project: Project; line: string }) {
  return (
    <footer className="gutter flex flex-wrap items-end justify-between gap-6 border-t border-current/20 py-10">
      <div><p className="text-4xl">{p.name}</p><p className="mt-1">{line}</p></div>
      <p className="max-w-[44ch]">Designed and built by {site.name}. {p.name} is a fictional brand, and its products and prices are samples. <A href={`/work/${p.slug}`} className="underline underline-offset-4">Read the case</A></p>
    </footer>
  );
}

function Drawer({ label }: { label: string }) {
  const c = useCart();
  const [done, setDone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!c.open) return setDone(false);
    const last = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") c.setOpen(false);
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("button,a")], first = f[0], end = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); last?.focus?.({ preventScroll: true }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c.open]);
  return (
    <AnimatePresence>
      {c.open && (
        <div className="fixed inset-0 z-50">
          <motion.div className="absolute inset-0 bg-black/50" onClick={() => c.setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col overflow-y-auto p-6 outline-none" style={{ background: "var(--panel, var(--s))", color: "var(--i)" }}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="flex items-center justify-between"><h2 className="text-2xl">{label} ({c.count})</h2><button type="button" onClick={() => c.setOpen(false)} className="min-h-11 px-2 underline underline-offset-4">Close</button></div>
            {c.lines.length === 0 ? <p className="mt-8">Nothing here yet. Add something you like and it will show up here.</p> : (
              <ul className="mt-6 grid gap-5">
                {c.lines.map((l) => (
                  <li key={l.id} className="grid grid-cols-[84px_1fr_auto] items-center gap-4">
                    <DrawerPic id={l.id} n={l.img} />
                    <div><p className="font-medium">{l.name}</p><p>{l.note}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <button type="button" aria-label={`One fewer ${l.name}`} className="size-11 border border-current/30" onClick={() => c.set(l.id, l.qty - 1)}>−</button><span className="w-9 text-center" aria-live="polite">{l.qty}</span>
                        <button type="button" aria-label={`One more ${l.name}`} className="size-11 border border-current/30" onClick={() => c.set(l.id, l.qty + 1)}>+</button>
                      </div>
                    </div>
                    <p>{money(l.price * l.qty)}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto grid gap-4 pt-8">
              <p className="flex justify-between border-t border-current/25 pt-4 text-xl"><span>Total</span><span>{money(c.total)}</span></p>
              {done ? <p role="status">This is a concept store, so checkout stops here. Yours won't. <A href="/#contact" className="font-semibold underline underline-offset-4">Start a project</A></p>
                : <Btn onClick={() => setDone(true)}>Go to checkout</Btn>}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
const DrawerPic = ({ id, n }: { id: string; n: number }) => <ProductPic slug={id.split(":")[0]} n={n} sizes="84px" className="aspect-[4/5] object-cover" />;
