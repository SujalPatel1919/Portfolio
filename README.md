# Sujal Patel — Portfolio Website

A 3D, animated portfolio for **Sujal Patel** (B.Tech CSE '28, Karnavati University) — targeting internships across **AI/ML · Data Analytics · Full-Stack · Mobile**.

Built with Next.js 15, TypeScript, Tailwind CSS, Three.js (real-time 3D hero), and Framer Motion.

## Features

- **3D hero** — Three.js torus-knot + particle scene with mouse parallax, extruded 3D name type that leans with your cursor, rotating role headline, and your GitHub avatar in a 3D-tilt card with orbiting pillar badges
- **All 4 pillars, equal** — Projects filter (`AI & Data / Full-Stack / Mobile`), skills bento grid, equal colour-coding throughout
- **Honest content** — skills shown as *Fundamentals / Currently Learning / Building Toward* (no fake mastery bars); unfinished projects are clearly marked "In development", never dressed up as shipped work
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

## Deploy to Vercel (free, ~2 minutes)

1. Push this folder to GitHub as a new repo, e.g. `sujal-patel-portfolio`
2. [vercel.com](https://vercel.com) → Add New Project → import the repo
3. Framework preset: **Next.js** (auto-detected) → Deploy
4. Add this site's URL to the `metadataBase` in `app/layout.tsx` and to your LinkedIn/GitHub profile

## Roadmap (next projects to feature)

1. ✅ This portfolio (Full-Stack)
2. ⏳ Data Analysis Dashboard — Python/Pandas (AI & Data)
3. ⏳ AI-Powered Web App — Next.js + AI feature (Full-Stack)
4. ⏳ Flutter Mobile App — Dart/Flutter (Mobile)

Change a project's `status` to `"live"` in `data/projects.ts` (and add its links) when it ships — the card, filter, and resume update themselves.

## Structure

```
app/            page.tsx (home), resume/, api/contact/, layout + OG image
components/     Navbar, Hero + Scene3D, Marquee, About, Skills, Projects, Journey,
                GitHubStats, Contact, Footer, TiltCard, Reveal, ThemeToggle
data/           profile.ts · projects.ts · resume.ts   ← edit these
public/
```
