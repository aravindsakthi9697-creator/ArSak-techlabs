"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/config/site";
import { asset } from "@/lib/asset";
import { budgets, enquirySchema, enquiryText, websiteTypes, type Enquiry } from "@/lib/contact";
import { gsap, useGsap } from "@/lib/gsap";
import { Lines } from "../ui/Bits";

type Status = "idle" | "sending" | "sent" | "manual";
const DRAFT = "arsak-enquiry";

export function Contact() {
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [ready, setReady] = useState<Enquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null), result = useRef<HTMLDivElement>(null);
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo("[data-bg]", { scale: 1.18, yPercent: -6 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Keep an unfinished message if the tab is closed by accident.
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT) || "{}") as Record<string, string>;
      for (const [k, v] of Object.entries(d)) {
        const el = form.current?.elements.namedItem(k);
        if (el instanceof RadioNodeList) el.value = v;
        else if (el) (el as HTMLInputElement).value = v;
      }
    } catch { /* storage can be unavailable */ }
  }, []);
  const read = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
  const saveDraft = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(read())); } catch { /* ignore */ } };
  useEffect(() => { if (status === "sent" || status === "manual") result.current?.focus(); }, [status]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = enquirySchema.safeParse(read());
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const i of parsed.error.issues) next[i.path[0] as keyof Enquiry] ??= i.message;
      setErrors(next);
      const first = form.current!.elements.namedItem(String(parsed.error.issues[0].path[0]));
      ((first instanceof RadioNodeList ? first[0] : first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({}); setStatus("sending"); setReady(parsed.data);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (!r.ok || !(await r.json()).ok) throw new Error();
      setStatus("sent"); form.current?.reset(); sessionStorage.removeItem(DRAFT);
    } catch { setStatus("manual"); }
  }
  const text = ready ? enquiryText(ready) : "";
  const err = (k: keyof Enquiry) => errors[k] && <p id={`${k}-error`} className="mt-2 text-[15px] font-medium text-[#ffb3a5]">{errors[k]}</p>;
  const aria = (k: keyof Enquiry) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <section ref={ref} id="contact" tabIndex={-1} className="relative isolate overflow-clip bg-oxblood">
      <img data-bg src={asset("renders/studio.webp")} alt="" loading="lazy" className="absolute inset-x-0 top-0 -z-10 h-[min(100%,1000px)] w-full object-cover" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[1100px] bg-gradient-to-b from-night/60 via-oxblood/60 to-oxblood" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[1100px] bg-gradient-to-r from-night/80 via-night/45 to-transparent" />
      <div className="gutter mx-auto max-w-[1400px] py-24 md:py-36">
        <Lines lines={["Let's Build", "Something Great", "Together."]} className="h-xl" />
        <div className="mt-14 grid grid-cols-1 items-start gap-10 md:mt-20 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div className="grid grid-cols-1 gap-4 lg:sticky lg:top-28">
            <p className="max-w-[36ch] text-lg">Have a business idea or need a professional website? Let's discuss your project and create a digital experience that works for your business.</p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="glass group rounded-2xl p-6 transition-colors hover:bg-signal-deep"><span className="block text-dust group-hover:text-white">Chat on WhatsApp</span><span className="text-xl font-semibold">{site.whatsappLabel}</span></a>
            <a href={`mailto:${site.email}`} className="glass group rounded-2xl p-6 transition-colors hover:bg-signal-deep"><span className="block text-dust group-hover:text-white">Send an email</span><span className="text-[clamp(15px,4.4vw,20px)] font-semibold [overflow-wrap:anywhere]">{site.email}</span></a>
          </div>
          <div className="glass rounded-[28px] p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" || status === "manual" ? (
                <motion.div key="done" ref={result} tabIndex={-1} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 outline-none" role="status">
                  {status === "sent" ? <><h3 className="display h-md">Thank you, {ready?.name.split(" ")[0]}. Your message is with us.</h3><p>We will reply to {ready?.email}.</p></> : <>
                    <h3 className="display h-md">Your message is ready, but it hasn't been sent yet.</h3>
                    <p>The form couldn't reach our inbox. Send the same message with one tap instead. Nothing you wrote is lost.</p>
                    <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-black/30 p-5 font-sans" data-lenis-prevent>{text}</pre>
                    <div className="flex flex-wrap gap-3">
                      <a className="btn btn-light" href={whatsappLink(text)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
                      <a className="btn btn-ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry from ${ready?.name}`)}&body=${encodeURIComponent(text)}`}>Send by email</a>
                      <button type="button" className="btn btn-ghost" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => setCopied(false))}>{copied ? "Copied" : "Copy message"}</button>
                    </div></>}
                  <button type="button" onClick={() => setStatus("idle")} className="min-h-11 w-fit underline underline-offset-4">{status === "sent" ? "Send another message" : "Edit my message"}</button>
                </motion.div>
              ) : (
                <motion.form key="form" ref={form} noValidate onSubmit={submit} onChange={saveDraft} exit={{ opacity: 0, y: -20 }} className="grid gap-7">
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" defaultValue={ready?.name} {...aria("name")} />{err("name")}</div>
                    <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" defaultValue={ready?.email} {...aria("email")} />{err("email")}</div>
                  </div>
                  <div className="field"><label htmlFor="business">Business name <span className="font-normal text-dust">(optional)</span></label><input id="business" name="business" autoComplete="organization" defaultValue={ready?.business} /></div>
                  <Chips name="type" legend="Website type" options={websiteTypes} value={ready?.type} aria={aria("type")}>{err("type")}</Chips>
                  <Chips name="budget" legend="Project budget" options={budgets} value={ready?.budget} aria={aria("budget")}>{err("budget")}</Chips>
                  <div className="field"><label htmlFor="message">Project description</label><textarea id="message" name="message" rows={5} placeholder="What does your business do, and what should the website help you achieve?" defaultValue={ready?.message} {...aria("message")} />{err("message")}</div>
                  <div aria-hidden className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  <button type="submit" disabled={status === "sending"} className="btn btn-light min-h-15 text-lg">{status === "sending" ? "Sending" : "Send my enquiry"}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
function Chips({ name, legend, options, value, aria, children }: { name: string; legend: string; options: readonly string[]; value?: string; aria: object; children: React.ReactNode }) {
  return <fieldset className="field" {...aria}><legend>{legend}</legend><div className="flex flex-wrap gap-2">{options.map((o) => <label key={o} className="chip relative !m-0 !font-normal"><input type="radio" name={name} value={o} defaultChecked={o === value} /><span>{o}</span></label>)}</div>{children}</fieldset>;
}
