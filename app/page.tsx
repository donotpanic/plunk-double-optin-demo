import { WaitlistForm } from "@/components/waitlist-form";

// TODO: this is placeholder copy — swap in your own product name and pitch.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <section className="flex w-full max-w-xl flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color:var(--olive)] bg-white/50 px-3 py-1 text-sm text-[color:var(--bark)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--bark)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--bark)]" />
          </span>
          Coming soon
        </div>

        {/* Headline */}
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-[color:var(--espresso)] sm:text-5xl">
          Join the waitlist.
        </h1>

        <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-[color:var(--bark)]">
          Drop your email and we&rsquo;ll send a confirmation link. Confirm it,
          and you&rsquo;re on the list — double opt-in, powered by Plunk.
        </p>

        {/* Form */}
        <div className="mt-10 w-full max-w-md">
          <WaitlistForm />
          <p className="mt-3 text-sm text-[color:var(--bark)]/80">
            We&rsquo;ll only email you about this. No spam.
          </p>
        </div>
      </section>

      <footer className="mt-16 text-sm text-[color:var(--bark)]/70">
        Double opt-in email capture · Next.js + Plunk
      </footer>
    </main>
  );
}
