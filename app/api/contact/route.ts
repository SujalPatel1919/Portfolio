import { NextResponse } from "next/server";
import { getEmail, profile } from "@/data/profile";

export const runtime = "nodejs";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(req: Request) {
  let body: { name?: string; email?: string; message?: string; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden `website` field. Pretend success, send nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();
  if (name.length < 2 || name.length > 80) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isEmail(email) || email.length > 120) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (message.length < 10 || message.length > 3000) return NextResponse.json({ error: "Please write a message of at least 10 characters." }, { status: 400 });

  const to = getEmail();
  const text = `New portfolio message\n\nFrom: ${name} <${email}>\n\n${message}`;
  const subject = `Portfolio contact from ${name}`;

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
    });
    if (!res.ok) return NextResponse.json({ error: "Email provider failed. Please email me directly instead." }, { status: 502 });
    return NextResponse.json({ ok: true });
  }

  // Not configured yet — be honest instead of faking a send.
  return NextResponse.json(
    { error: `The contact form isn't connected to an email service yet. Please email ${profile.name} directly — the address is revealed in the Contact section.` },
    { status: 503 }
  );
}
