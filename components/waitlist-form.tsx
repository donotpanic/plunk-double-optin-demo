"use client";

// components/waitlist-form.tsx
// Notice the success state: "Check your inbox to confirm" — NOT "you're subscribed."
// With double opt-in they aren't on the list until they click the email link.
// Setting the wrong expectation here is the most common double opt-in mistake.

import { useState } from "react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-[color:var(--olive)] bg-white/60 p-6 text-center">
        <p className="text-lg font-semibold text-[color:var(--espresso)]">
          Check your inbox to confirm.
        </p>
        <p className="mt-1 text-sm text-[color:var(--bark)]">
          Click the link we just sent to lock in your spot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      {/* Honeypot: off-screen, off the tab order. Bots fill it; humans don't. */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex-1">
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          disabled={status === "loading"}
          className="h-12 w-full rounded-lg border border-[color:var(--olive)] bg-white px-4 text-[color:var(--espresso)] placeholder:text-[color:var(--bark)]/60 focus:border-[color:var(--bark)] focus:outline-none focus:ring-2 focus:ring-[color:var(--bark)]/30"
        />
        {status === "error" && (
          <p className="mt-1.5 text-sm text-red-700">{errorMessage}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="h-12 rounded-lg bg-[color:var(--bark)] px-6 font-medium text-[color:var(--cream)] transition-colors hover:bg-[color:var(--espresso)] disabled:opacity-60"
      >
        {status === "loading" ? "Joining…" : "Join the waitlist"}
      </button>
    </form>
  );
}
