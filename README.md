# Kera Hosting

Marketing site for **Kera Hosting** — a Nepal-based web hosting & domain company.
Live at [kerahosting.vercel.app](https://kerahosting.vercel.app) (auto-deploys from `main` on Vercel).

## Stack

- **React 19 + Vite** · **React Router 7** · **Tailwind CSS v4** (`@tailwindcss/vite`) · **lucide-react**

## Run locally

```bash
pnpm install
pnpm dev      # dev server
pnpm build    # production build
pnpm preview  # preview the production build
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero (dashboard mockup), features, workflow, pricing preview, domains, testimonials, FAQ |
| `/hosting` | Web hosting — included features, tech stack, plans |
| `/domains` | Domains — .com/.ninja/.lol search demo + prices (.np/.org.np are free from the Nepal govt), FAQ |
| `/pricing` | Pricing — monthly/yearly toggle, full comparison table, FAQ |
| `/about` | About Kera — story and values |
| `/contact` | Contact — info cards + working form UI (no backend yet) |
| `/login`, `/register` | Auth placeholders (no backend yet — show a demo notice) |

## Editing content

Everything customer-facing lives in **one file**: [`src/data/site.js`](src/data/site.js)

- Plans & NPR prices (`plans`) — monthly/yearly prices, features, featured plan
- Domain prices (`tlds`), stats, FAQs, testimonials, contact details (`site`)

Change a price or email there and it updates everywhere.

## Design

8-bit pixel design system, tokenized in `src/index.css` (`@theme`), built around the Kera banana logo (`public/kerahosting.jpeg`, mark crop in `public/logo-mark.jpeg`):

- Pure white canvas with a **dithered sky-blue pixel wash** + 6-band rainbow pixel rule in hero bands / footer only
- **Pixelify Sans** for display headings, badges, and buttons; Inter for body; JetBrains Mono for code/terminal surfaces
- **0px corners everywhere** (no pills, no curves) — depth from 2px ink borders and hard `4px 4px 0` offset shadows (banana gold `#ffd426` on primary/dark elements)
- Black primary CTAs, dark `#171717` featured surfaces, night `#071933` header band
- 96px section rhythm (`py-24`), 1200px container

## Deployment

Vercel deploys `main` automatically. `vercel.json` adds the SPA rewrite so
direct visits to `/pricing` etc. don't 404.
