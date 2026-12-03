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

## Design system

| Token | Value |
| --- | --- |
| Background | `#0B0B0C` |
| Surface | `#141416` |
| Text | `#F5F2EC` |
| Accent (champagne gold) | `#C8A96A` |
| Secondary (copper) | `#B87333` |
| Headings | Fraunces |
| Body | Inter |

Currency: Indian formatting (`₹12,50,000`), prices **ex-GST** with **18% GST** breakdown via `lib/format.ts`.

Accessibility: WCAG AA focus rings, `prefers-reduced-motion` disables Lenis, custom cursor, grain animation, and magnetic pull.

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

Content is fetched via typed GROQ in `sanity/queries.ts`. Without Sanity env vars, `lib/data` serves `mock-data.ts` (5–6 designs per category).

## Roadmap (next phases)

1. Full Sanity Studio schemas (stubs in `sanity/schemas`)
2. Upload real GLB / panorama assets
3. Enquiry form → Supabase + Resend
4. Persist quotes / lead pipeline
