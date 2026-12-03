import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(80),
  company: z.string().max(120).optional().or(z.literal("")),
  phone: z.string().min(8).max(20),
  email: z.string().email(),
  city: z.string().min(2).max(80),
  units: z.string().max(40).optional().or(z.literal("")),
  timeline: z.string().max(80).optional().or(z.literal("")),
  message: z.string().max(2000).optional().or(z.literal("")),
  categorySlug: z.string().optional(),
  designSlug: z.string().optional(),
  /** Honeypot — must stay empty */
  website: z.string().max(0).optional().or(z.literal("")),
});

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || row.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (row.count >= 8) return false;
  row.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const sales = process.env.SALES_EMAIL || process.env.LEADS_NOTIFY_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

  if (apiKey && sales) {
    const resend = new Resend(apiKey);
    const text = Object.entries(parsed.data)
      .filter(([k]) => k !== "website")
      .map(([k, v]) => `${k}: ${v || "—"}`)
      .join("\n");
    await resend.emails.send({
      from,
      to: sales,
      subject: `New quote request — ${parsed.data.name}`,
      text,
    });
    await resend.emails.send({
      from,
      to: parsed.data.email,
      subject: "We received your Kitosha enquiry",
      text: `Hi ${parsed.data.name},\n\nThanks for reaching out. Our team will reply shortly with a quotation.\n\n— Kitosha Interiors`,
    });
  } else {
    console.info("[enquiry]", parsed.data);
  }

  return NextResponse.json({ ok: true });
}
