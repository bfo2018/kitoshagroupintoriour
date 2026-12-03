# Kitosha Interiors

Futuristic marketing site for an India-based interior & furniture company. Visitors explore packaged designs across five categories, review INR pricing (ex-GST + GST breakdown), and send enquiries to sales.

## Stack

- **Next.js 15** (App Router) · TypeScript strict
- **Tailwind CSS v4** + **shadcn/ui** primitives
- **Framer Motion** · **GSAP ScrollTrigger** · **Lenis** smooth scroll
- **React Three Fiber** + **drei** · **@google/model-viewer** (AR)
- **Sanity CMS** (content) · **Supabase** (leads/quotes)
- **Resend** (email) · **@react-pdf/renderer** (quotations)
- **Zod** + **React Hook Form**
- Deploy target: **Vercel**

## Getting started

```bash
# 1. Install
npm install

# 2. Env (optional for UI — mock data is used without CMS)
cp .env.example .env.local

# 3. Develop
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Sanity Studio (embedded)

Studio lives at [`/studio`](http://localhost:3000/studio).

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage)
2. Add CORS origin `http://localhost:3000` (and your Vercel domain)
3. Fill `.env.local`:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=yourProjectId
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_WRITE_TOKEN=sk...   # Editor token with write access
```

4. Seed all 5 categories × 5 designs (+ projects, testimonials, site settings):

```bash
npm run seed
```

5. Open [http://localhost:3000/studio](http://localhost:3000/studio) to edit content.

Schemas: **Category**, **Design**, **Project**, **Testimonial**, **Site Settings**.

> Note: production builds use webpack (`npm run build`) because Turbopack currently cannot bundle Sanity Studio. Dev can stay on Turbopack; if `/studio` misbehaves locally, run `npm run dev:webpack`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (`production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | GROQ API version |
| `SANITY_API_READ_TOKEN` | Private Sanity reads (optional) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only writes for leads |
| `RESEND_API_KEY` | Transactional email |
| `RESEND_FROM_EMAIL` | From address |
| `LEADS_NOTIFY_EMAIL` | Sales inbox for new enquiries |

Without Sanity credentials, `lib/data` serves `lib/data/mock-data.ts`.

## Folder structure

```
app/                 # App Router pages & global styles
components/
  layout/            # Navbar, Footer
  providers/         # Lenis, app shell
  effects/           # Cursor, grain, page transitions
  ui/                # shadcn + magnetic button
lib/
  data/              # CMS access + mock fallback
  format.ts          # INR / GST helpers
  supabase/          # Leads client stub
sanity/              # Client, env, GROQ stubs
types/               # Shared domain types
public/models/       # GLB assets (lazy-loaded later)
```

## Themes, journey & content

- **Themes:** Ivory (default) and Teal via navbar toggle (`data-theme`, `localStorage`).
- **Order journey:** editable in `data/journey.ts` (lead times, transit, payment terms — marked PLACEHOLDER).
- **Trust pages:** `/how-we-work`, `/warranty-and-support`, `/projects`, `/faq` — copy in `data/trust-content.ts`.
- **BOQ:** `GET /api/boq` returns CSV (exceljs not added yet — ask before enabling XLSX).
- **Enquiries / site visits:** `POST /api/enquiry` (Resend + honeypot + rate limit).
- **Shareable quotes:** `/quote/[id]` uses a compact base64 config (Supabase optional later).
- **Dev helpers:** `/dev/pins` (404 in production).

### Design system — themes

Two themes via `data-theme` on `<html>`. Default **ivory**. Toggle in the navbar; choice is stored in `localStorage` (`kitosha-theme`) and applied with an inline boot script before first paint.

| Token | Ivory (default) | Teal |
| --- | --- | --- |
| `--bg` | `#F6F1E9` | `#1E4D4F` |
| `--card` | `#FFFFFF` | `#296264` |
| `--raised` | `#EFE8DC` | `#327073` |
| `--text` | `#1F2A24` | `#F5EFE4` |
| `--muted` | `#5E6A63` | `#D5EBE5`† |
| `--accent` | `#1F5A44` | `#F2B66D` |
| `--accent-ink` | `#FFFFFF` | `#1B2F30` |
| `--price` | `#8A6428`† | `#FFD9A0` |
| `--border` | `#E2D9C9` | `rgba(245,239,228,.14)` |
| `--scrim` | dark green → transparent | dark teal → transparent |

† Adjusted from the original brief for WCAG AA 4.5:1 (ivory price darkened from `#B8893B`; teal muted lightened from `#B9CFC9`).

**Change tokens:** edit `lib/themes.ts` and the matching `[data-theme]` blocks in `app/globals.css`. Tailwind maps them in `@theme inline` as `bg-bg`, `bg-card`, `bg-raised`, `text-text`, `text-muted`, `bg-accent`, `text-accent-ink`, `text-price`, `border-border`.

Typography: **Fraunces** (display) · **Inter** (body).

Currency: Indian formatting (`₹12,50,000`), prices **ex-GST** with **18% GST** breakdown via `lib/format.ts`.

Accessibility: WCAG AA focus rings; `prefers-reduced-motion` disables theme color transitions, grain, marquee, and pin pulse.

## Scripts

```bash
npm run dev      # Turbopack dev server
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

## AI assistant

Floating **Ask Kitosha** widget streams from `POST /api/assistant` (Claude).
Catalogue facts (including ex-GST prices) are injected into the system prompt from Sanity/mock — the model is instructed never to invent prices. Recommendations render inline cards via a fenced `designs` JSON block.

Requires `ANTHROPIC_API_KEY` in `.env.local`.

## Personalisation

The homepage hero adapts category focus from:

1. UTM (`utm_campaign` / `utm_content` / `utm_term` / `utm_source`)
2. Document referrer keywords
3. Prior category clicks stored in `localStorage`

## Key routes

| Route | Description |
| --- | --- |
| `/` | Immersive marketing home (personalised hero) |
| `/studio` | Embedded Sanity Studio |
| `/category/[slug]` | Category hero + design carousel + compare (max 3) |
| `/category/[slug]/[design]` | 3D/gallery/AR (WebXR) viewer, finishes, live price, quote PDF |
| `/api/assistant` | Streaming Claude design assistant |
| `/api/catalogue` | Compact catalogue JSON for chat cards |

Theme toggle lives in the navbar (Ivory ↔ Teal).

Content is fetched via typed GROQ in `sanity/queries.ts`. Without Sanity env vars, `lib/data` serves `mock-data.ts` (5–6 designs per category).

## Roadmap (next phases)

1. Full Sanity Studio schemas (stubs in `sanity/schemas`)
2. Upload real GLB / panorama assets
3. Enquiry form → Supabase + Resend
4. Persist quotes / lead pipeline
