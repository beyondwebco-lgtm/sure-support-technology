# SureSupport Technology — Website

A modern, dark-themed, fully responsive static website for **SureSupport Technology** (IT Training & Placement Services, Sanpada, Navi Mumbai), built with Next.js App Router, TypeScript, Tailwind CSS v4, Lucide React, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Typography:** Sora (headings) & Manrope (body) via `next/font/google`
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Deployment:** Vercel-ready (no database, auth, or backend required)

## Pages

- `/` — Homepage (all 13 sections)
- `/about` — About the institute, founder profile, and placement assistance
- `/training-programs` — Detailed breakdown of all 4 technical training programs
- `/curriculum` — Interactive 15-module curriculum accordion with category filtering
- `/reviews` — Verified student reviews carousel (swipe & keyboard enabled)
- `/contact` — Office details, Google Maps embed, and WhatsApp-ready enquiry form
- `/privacy-policy` — Privacy policy and trademark notice

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Updating Configuration & Content

All editable content is separated under `src/data/`:

| File | Contents |
| --- | --- |
| `src/data/site.ts` | Company info, founder details/photo path, WhatsApp number, phone, email, office hours, social media links, site URL, SEO keywords |
| `src/data/programs.ts` | Four training programs and enquiry dropdown options |
| `src/data/curriculum.ts` | All 15 curriculum modules and sub-topics |
| `src/data/technologies.ts` | 14 technologies & enterprise tools grid |
| `src/data/highlights.ts` | Hero highlights, Why Choose Us cards, and Placement Assistance highlights |
| `src/data/faqs.ts` | Frequently Asked Questions |
| `src/data/reviews.ts` | Student reviews (placeholder entries marked `isPlaceholder: true` are **automatically hidden in production builds**) |

### Activating WhatsApp Enquiries & Contact Info

Open `src/data/site.ts` and update:

- `contact.whatsappNumber` (digits only with country code, e.g. `"9198XXXXXXXX"`) — immediately activates direct WhatsApp redirect on the enquiry form **and** displays the floating WhatsApp button across the site.
- `contact.phoneDisplay`, `contact.email`, `contact.officeHours`
- `socialLinks.linkedin`, `instagram`, `youtube`, `facebook`
- `founder.photoUrl` (e.g. `"/images/founder.jpg"` after placing the image in `public/images/`)

### Adding Genuine Student Reviews

Open `src/data/reviews.ts` and add verified entries **without** `isPlaceholder: true`. Sample placeholder cards are automatically hidden when `NODE_ENV === "production"`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into [Vercel](https://vercel.com/).
3. Set the optional environment variable `NEXT_PUBLIC_SITE_URL` to your production domain (used by `sitemap.xml`, `robots.txt`, Open Graph URLs, and structured data).
4. Click **Deploy** — Next.js App Router builds and optimizes all static pages and assets automatically.
