"use client";
import type { CSSProperties, ImgHTMLAttributes, ReactNode } from "react";
import { asset } from "@/lib/asset";
import { gsap, useGsap } from "@/lib/gsap";

export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 13 13 3M5 3h8v8" /></svg>
);

/** Renders and screenshots ship in two widths: name.webp and name-s.webp. */
export function Pic({ name, sizes = "100vw", w, h, wide, eager, ...rest }: { name: string; sizes?: string; w: number; h: number; wide: number; eager?: boolean } & ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={asset(`${name}.webp`)}
      srcSet={`${asset(`${name}-s.webp`)} ${Math.round(wide / 2)}w, ${asset(`${name}.webp`)} ${wide}w`}
      sizes={sizes} width={w} height={h} decoding="async"
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined}
      {...rest} alt={rest.alt ?? ""}
    />
  );
}
type Named = Omit<ImgHTMLAttributes<HTMLImageElement>, "width" | "height"> & { slug: string; sizes?: string; eager?: boolean };
export const HeroPic = ({ slug, ...r }: Named) => <Pic name={`renders/${slug}-hero`} w={1680} h={1050} wide={1680} {...r} />;
export const CutPic = ({ slug, ...r }: Named) => <Pic name={`renders/${slug}-cut`} w={1000} h={1000} wide={1000} {...r} />;
export const ProductPic = ({ slug, n, ...r }: Named & { n: number }) => <Pic name={`renders/${slug}-${n}`} w={800} h={1000} wide={800} {...r} />;

/** Lines slide up from behind their own baseline while the letters widen into place. */
export function Lines({ lines, as: Tag = "h2", className = "", style, id }: { lines: string[]; as?: "h1" | "h2" | "p"; className?: string; style?: CSSProperties; id?: string }) {
  const ref = useGsap<HTMLHeadingElement>((el) => {
    gsap.from(el.querySelectorAll(".line > span"), {
      yPercent: 115, skewX: -14, fontStretch: "76%", duration: 1.25, stagger: 0.1, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
  return (
    <Tag ref={ref} id={id} className={`display ${className}`} style={style}>
      {lines.map((l, i) => (
        <span className="line" key={l}><span>{l}{i < lines.length - 1 ? " " : ""}</span></span>
      ))}
    </Tag>
  );
}

/** Children rise in sequence when the group enters the viewport. */
export function Rise({ children, className = "", select = ":scope > *" }: { children: ReactNode; className?: string; select?: string }) {
  const ref = useGsap<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll(select), { y: 56, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 84%", once: true } });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
