// app/api/subscribe/route.ts
// The signup endpoint. The browser never talks to Plunk directly — it posts here,
// and this server route holds the secret key and makes the two Plunk calls.

import { NextResponse } from "next/server";
import { createContact, trackSignup } from "@/lib/plunk";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  // Parse the body.
  let body: { email?: string; company?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: a hidden "company" field real users never fill. If it's set, it's a
  // bot — pretend success and do nothing.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  // Validate the email server-side (never trust the client).
  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // The double opt-in: create as unconfirmed, then fire the event that sends the
  // confirmation email. They aren't on the list until they click the link.
  try {
    await createContact(email);
    await trackSignup(email);
  } catch (err) {
    console.error("subscribe failed", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
