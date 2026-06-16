# Plunk double opt-in demo

A minimal **Next.js** waitlist form with **double opt-in email capture** powered by
[Plunk](https://useplunk.com). Clone it, add your keys, deploy to Vercel.

The whole double opt-in mechanism is one flag — `subscribed: false`. You don't
build confirm routes, tokens, or a database. Plunk owns the entire confirmation
flow.

> Not sponsored — I just like Plunk. I set this up for my own page's email
> list and wanted to share the recipe.

## How it works

```
Browser form
   └─ POST /api/subscribe { email }        (your server route — holds the secret key)
        ├─ honeypot check                  silently drop bots
        ├─ validate email
        ├─ createContact(email)            POST /contacts   subscribed:false   [SECRET key]
        └─ trackSignup(email)              POST /v1/track   event:"signup.pending"  [PUBLIC key]
                                                │
                          Plunk Workflow A (trigger: signup.pending)
                                                │
                              sends confirmation email with {{subscribeUrl}}
                                                │
                            user clicks  ───►  Plunk sets subscribed:true,
                                               fires contact.subscribed
                                                │
                          Plunk Workflow B (trigger: contact.subscribed)
                                                │
                                       sends welcome email
```

## Files

| File | What it does |
|------|--------------|
| `app/page.tsx` | The landing page + waitlist form. |
| `components/waitlist-form.tsx` | Client form. Success copy = "check your inbox to confirm." |
| `app/api/subscribe/route.ts` | Server route: honeypot → validate → two Plunk calls. |
| `lib/plunk.ts` | The Plunk client. `subscribed:false` is the double opt-in. |
| `.env.example` | The two keys you need. |

## 1. Run it locally

```bash
git clone <your-repo-url>
cd plunk-double-optin-demo
npm install
cp .env.example .env.local      # paste your Plunk keys
npm run dev                      # http://localhost:3000
```

## 2. Plunk setup (one time)

Do this in your [Plunk dashboard](https://useplunk.com). Plunk owns the emails and
the confirmation flow — your app just fires one event.

1. **Get both API keys** (Project settings → API keys):
   - Secret key (`sk_…`) → `PLUNK_SECRET_API_KEY`
   - Public key (`pk_…`) → `PLUNK_PUBLIC_API_KEY`
2. **Verify your sending domain.** Plunk gives you DNS records — typically SPF,
   DKIM, DMARC, and a return-path record. Add them at your DNS provider. Skip this
   and your confirmation email lands in spam, so it's required.
3. **Create two email templates:**
   - **Confirmation** — type **Transactional**. Must include `{{subscribeUrl}}`
     as the confirm link. (Transactional is required — a marketing email to an
     unconfirmed contact is silently skipped by Plunk.)
   - **Welcome** — type **Marketing**. Sent after they confirm.
4. **Create two workflows (Automations):**
   - **Workflow A** — trigger: event `signup.pending` → send the confirmation template.
   - **Workflow B** — trigger: event `contact.subscribed` → send the welcome template.
5. **Set your From address** (e.g. `hello@yourdomain.com`) on both templates.

> The event name `signup.pending` must match exactly between `lib/plunk.ts`
> (`SIGNUP_EVENT`) and Workflow A's trigger.

## 3. Push to GitHub

Create a **private** repo and push:

```bash
git init
git add .
git commit -m "Plunk double opt-in demo"
git branch -M main
git remote add origin <your-private-repo-url>
git push -u origin main
```

`.env.local` is gitignored, so your keys never leave your machine.

## 4. Deploy to Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import your repo.
   Framework preset auto-detects as **Next.js**.
2. Under **Environment Variables**, add:
   - `PLUNK_SECRET_API_KEY`
   - `PLUNK_PUBLIC_API_KEY`
3. **Deploy.** You get a live `*.vercel.app` URL.

That's it — submit the form on your live site, check your inbox, click confirm,
and watch the contact flip to subscribed in Plunk.

## Customize

Placeholder copy lives in `app/page.tsx` and `app/layout.tsx` (title, headline,
pitch). The color palette is defined as CSS variables in `app/globals.css`:

```
--cream:    #F7F1DE   (background)
--olive:    #B0BA99   (borders)
--bark:     #9D6638   (buttons / primary)
--espresso: #4E220F   (headings)
```
