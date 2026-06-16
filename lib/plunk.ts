// lib/plunk.ts
// A tiny Plunk client. Double opt-in lives in ONE flag: subscribed: false.
//
// We create the contact as unconfirmed, then fire an event that triggers Plunk's
// confirmation email. The contact only flips to subscribed when they click the
// {{subscribeUrl}} link inside that email. You do NOT build your own confirm
// route, tokens, or database — Plunk owns the whole confirmation flow.

const PLUNK_BASE_URL = "https://next-api.useplunk.com";

// The event name your Plunk workflow listens for. Must match the trigger you set
// on "Workflow A" in the Plunk dashboard exactly.
export const SIGNUP_EVENT = "signup.pending";

function requireKey(name: "PLUNK_SECRET_API_KEY" | "PLUNK_PUBLIC_API_KEY"): string {
  const key = process.env[name];
  if (!key) throw new Error(`${name} is not set`);
  return key;
}

async function plunkPost(path: string, key: string, body: unknown) {
  const res = await fetch(`${PLUNK_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Plunk POST ${path} failed (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

// SECRET key, POST /contacts.
// subscribed:false keeps the contact UNCONFIRMED until they click the link.
export function createContact(email: string) {
  return plunkPost("/contacts", requireKey("PLUNK_SECRET_API_KEY"), {
    email,
    subscribed: false,
  });
}

// PUBLIC key, POST /v1/track.
// Fires the event that starts your confirmation workflow. Pass subscribed:false
// here too, so this call never auto-subscribes the contact before they confirm.
export function trackSignup(email: string) {
  return plunkPost("/v1/track", requireKey("PLUNK_PUBLIC_API_KEY"), {
    event: SIGNUP_EVENT,
    email,
    subscribed: false,
  });
}
