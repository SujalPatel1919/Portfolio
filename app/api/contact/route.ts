import { NextResponse } from "next/server";
import { getEmail, profile } from "@/data/profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT = 5; // messages per IP per window
const RATE_WINDOW_MS = 10 * 60 * 1000;

// In-memory per-instance rate limiter. On serverless this resets per instance
// and per cold start, so it's a speed-bump, not a guarantee — the email
// provider's own quotas/protected sending domain are the second layer.
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip") || "unknown";
}

/** Coerce unknown JSON values safely — never call .trim() on a non-string. */
function asString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.slice(0, maxLength);
}

/** Strip CR/LF and control chars so user input can't forge email headers. */
function stripHeaderDanger(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(req: Request) {
  // Body-size + content-type gates before parsing anything.
  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Message is too large." }, { status: 413 });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 415 });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: "Too many messages from this network. Please wait a few minutes or email me directly." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden `website` field. Pretend success, send nothing.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = stripHeaderDanger(asString(body.name, 80));
  const email = stripHeaderDanger(asString(body.email, 120));
  const message = asString(body.message, 3000).trim();

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Please write a message of at least 10 characters." }, { status: 400 });

  const to = getEmail();
  const text = `New portfolio message\n\nFrom: ${name} <${email}>\n\n${message}`;
  const subject = `Portfolio contact from ${name}`;

  try {
    // Option A: Resend
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject,
          text,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) return NextResponse.json({ error: `Email provider failed (${res.status}). Please email me directly instead.` }, { status: 502 });
      return NextResponse.json({ ok: true });
    }

    // Option B: Formspree endpoint (server-side)
    if (process.env.FORMSPREE_ENDPOINT) {
      const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) return NextResponse.json({ error: "Email provider failed. Please email me directly instead." }, { status: 502 });
      return NextResponse.json({ ok: true });
    }
  } catch {
    return NextResponse.json({ error: "The email service couldn't be reached. Please email me directly instead." }, { status: 502 });
  }

  // Not configured yet — be honest instead of faking a send.
  return NextResponse.json(
    { error: `The contact form isn't connected to an email service yet. Please email ${profile.name} directly — the address is revealed in the Contact section.` },
    { status: 503 }
  );
}
