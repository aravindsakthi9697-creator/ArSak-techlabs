"use client";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useFinePointer, useReducedMotion } from "@/lib/env";

/** Keeps the native cursor and adds a label that says what a click will do. Any element can set data-cursor="Label". */
export function Cursor() {
  const on = useFinePointer();
  const still = useReducedMotion();
  const [label, setLabel] = useState("");
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 420, damping: 34 }), sy = useSpring(y, { stiffness: 420, damping: 34 });
  useEffect(() => {
    if (!on) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX + 18); y.set(e.clientY + 20);
      setLabel((e.target as Element | null)?.closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [on, x, y]);
  if (!on || still) return null;
  return (
    <AnimatePresence>
      {label && (
        <motion.div aria-hidden className="cursor-tag" style={{ x: sx, y: sy }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }}>
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
