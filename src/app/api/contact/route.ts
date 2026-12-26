import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { enquirySchema, enquiryText } from "@/lib/contact";

/** Best-effort limit per server instance. Put a shared store or your host's firewall in front for heavy traffic. */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000, MAX = 5;
function limited(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX;
}
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return fail("too_many_requests", 429);
  const parsed = enquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("invalid", 400);
  const e = parsed.data;
  if (e.website) return NextResponse.json({ ok: true }); // honeypot: let the bot think it worked

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM, CONTACT_WEBHOOK_URL } = process.env;
  try {
    let r: Response;
    if (RESEND_API_KEY && CONTACT_FROM) {
      r = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({ from: CONTACT_FROM, to: CONTACT_TO || site.email, reply_to: e.email, subject: `New ${e.type.toLowerCase()} enquiry from ${e.name.replace(/[\r\n]/g, " ")}`, text: enquiryText(e) }),
      });
    } else if (CONTACT_WEBHOOK_URL) {
      const { website: _, ...enquiry } = e;
      r = await fetch(CONTACT_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(10_000), body: JSON.stringify({ text: enquiryText(e), ...enquiry }) });
    } else return fail("not_configured", 503); // the form then offers WhatsApp, email or copy
    if (!r.ok) throw new Error(`Delivery failed with ${r.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return fail("delivery_failed", 502);
  }
}
