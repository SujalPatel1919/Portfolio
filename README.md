# Sujal Patel — Portfolio Website

A 3D, animated portfolio for **Sujal Patel** (B.Tech CSE '28, Karnavati University) — targeting internships across **AI/ML · Data Analytics · Full-Stack · Mobile**.

Built with Next.js 15, TypeScript, Tailwind CSS, Three.js (real-time 3D hero), and Framer Motion. The cream-and-gold theme matches the GitHub profile (`SujalPatel1919/profile/config.json`): light `#FFFBF2`/`#C9A227`, dark `#171208`/`#E3C26A`.

## Features

- **3D hero** — Three.js torus-knot + particle scene with mouse parallax, extruded 3D name type that leans with your cursor, rotating role headline, and your GitHub avatar in a 3D-tilt card with orbiting pillar badges
- **All 4 pillars, equal** — Projects filter (`AI & Data / Full-Stack / Mobile`), skills bento grid, equal colour-coding throughout
- **Professional project cards** — flat glass surfaces, solid + outline buttons, no tilt/rainbow gradients; unfinished projects stay hidden until shipped (see "Adding a project safely" below)
- **Honest content** — skills shown as *Fundamentals / Currently Learning / Building Toward* (no fake mastery bars)
- **Resume page (`/resume`)** — printable one-page A4 resume generated from the *same* data files as the website, so site and resume never disagree. "Download / Print PDF" button included
- **Contact section** — working form (validation + anti-spam honeypot) that emails you via Resend or Formspree (see `.env.example`), plus a click-to-reveal email button so the address isn't scraped from page source, and LinkedIn
- **Live GitHub stats** — public repos / followers fetched server-side from the GitHub API (hourly revalidation) with a graceful fallback
- **Dark mode by default** + light toggle, mobile-first, `prefers-reduced-motion` respected, SEO metadata + auto-generated Open Graph image for LinkedIn sharing

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000  (portfolio)
                # http://localhost:3000/resume  (resume)
npm run build   # production build
npm run start   # serve the production build
```

## Make it yours — edit ONE place

Everything (homepage **and** resume) is driven by:

| File | Edit this to change |
|---|---|
| `data/profile.ts` | Name, roles, about, skills, education timeline, socials, email, avatar |
| `data/projects.ts` | Projects, categories, stack, status (`live` / `building` / `planned`), progress, links |
| `data/resume.ts` | Derived automatically — rarely touch directly |

> `TODO:` comments in those files mark the placeholders to fill in (hackathon details, portfolio repo link).

## Contact form email (one-time setup)

The form needs an email provider — without one it honestly tells visitors to email you directly instead of pretending to send. Pick one in Vercel → Settings → Environment Variables (see `.env.example`):

- **Resend** — set `RESEND_API_KEY` (+ optional `CONTACT_FROM_EMAIL`)
- **Formspree** — set `FORMSPREE_ENDPOINT`

## Permanent deployment on Vercel (free, ~5 minutes, one-time)

Your site is permanent as long as the GitHub repo + Vercel project exist.
Every push to `main` auto-deploys to production; other branches/PRs get
preview URLs. `vercel.json` + `.nvmrc` pin the framework, build commands,
region (Mumbai `bom1` — closest to Gujarat), and Node 22 so deploys stay
reproducible.

### Step 1 — Push this repo to your GitHub
1. Turn on **2FA** for your GitHub account (Settings → Password and authentication) — this protects the repo.
2. On github.com create a **new public repo** named `sujal-patel-portfolio` (do *not* tick "initialize with README" — this folder already has history).
3. In this folder, run:
   ```bash
   git remote add origin https://github.com/SujalPatel1919/sujal-patel-portfolio.git
   git push -u origin main
   ```

### Step 2 — Import into Vercel
1. Sign up / log in at [vercel.com](https://vercel.com) **with your GitHub account** (so future pushes auto-deploy).
2. **Add New… → Project → Import** your `sujal-patel-portfolio` repo.
3. Framework preset should auto-detect **Next.js** (also pinned in `vercel.json`). Leave root directory as `./`. Click **Deploy** and wait ~1–2 minutes.
4. Vercel gives you a permanent URL like `sujal-patel-portfolio.vercel.app`.

### Step 3 — Point the site metadata at the live URL
In `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts`, replace the
placeholder `https://sujal-patel.vercel.app` with your real Vercel URL (or a
custom domain), commit, and push — Vercel redeploys automatically. This fixes
Open Graph/canonical/sitemap URLs for LinkedIn sharing.

### Step 4 — (Optional but recommended) Email for the contact form
Vercel project → **Settings → Environment Variables** → add *either* a
Resend key (`RESEND_API_KEY`, plus `CONTACT_FROM_EMAIL`) *or* a Formspree
endpoint (`FORMSPREE_ENDPOINT`) — see `.env.example`. Apply to Production,
then **Deployments → ⋯ → Redeploy**. Never prefix these with `NEXT_PUBLIC_`
(that would expose them in the browser).

### Step 5 — Optional extras
- **Custom domain:** Vercel project → Settings → Domains → add yours and follow the DNS steps at your registrar.
- **Rollback:** Deployments tab → ⋯ on any older production deploy → *Promote to Production*.
- **Add the live URL** to your LinkedIn Featured section and GitHub profile README.

### Security baseline (already built in)
CSP + `nosniff`/`DENY`/HSTS/referrer/permissions headers (`next.config.ts`),
https-only validated links, plain-text rendering (no HTML injection),
hardened contact API (type checks, body-size cap, header-injection stripping,
rate limiting, honeypot, provider timeouts), WebGL failure guards, error
boundary + custom 404, and **0 known vulnerabilities** in `npm audit`
(PostCSS pinned via `overrides` in `package.json`).

## Roadmap (next projects to feature)

1. ✅ This portfolio (Full-Stack)
2. ⏳ Data Analysis Dashboard — Python/Pandas (AI & Data)
3. ⏳ AI-Powered Web App — Next.js + AI feature (Full-Stack)
4. ⏳ Flutter Mobile App — Dart/Flutter (Mobile)

### Adding a project safely (only you can do this)

Unfinished projects live in `data/projects.ts` with `visible: false`. That is a
**secure-by-default** publish switch: a project appears on the site and resume
**only** if `visible: true` is explicitly set.

- There is **no admin panel, submission form, or API** that can add projects —
  publishing requires editing this file in your own GitHub repo (your account,
  your password/2FA, git history). Nobody else can publish or alter projects.
- Links are validated at render time: only `https://` (or same-site `/`) URLs
  become buttons, and only for `status: "live"` projects. `javascript:`/`data:`
  or malformed URLs are silently dropped. Text is rendered as plain React text
  (never raw HTML), so markup/script injection through project fields can't execute.
- Security headers (nosniff, frame denial, referrer policy, HSTS) are set in
  `next.config.ts`.

To publish when a project truly ships: set `status: "live"` + `visible: true`,
add real GitHub/live-demo URLs, commit, push. The card, category filter (it
auto-appears when you have 2+ categories), and resume update themselves.

## Structure

```
app/            page.tsx (home), resume/, api/contact/, layout + OG image
components/     Navbar, Hero + Scene3D, Marquee, About, Skills, Projects, Journey,
                GitHubStats, Contact, Footer, TiltCard, Reveal, ThemeToggle
data/           profile.ts · projects.ts · resume.ts   ← edit these
public/
```
