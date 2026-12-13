# ReviewLens

**AI review intelligence for Indian e-commerce sellers.**
Paste a Flipkart or Meesho product link, and ReviewLens reads the customer reviews and tells the seller what is really going wrong: the main product problems, what customers are saying in Hinglish and Benglish, which reviews look fake, and roughly how much money each problem is costing in returns.

**Live demo (no login): [reviewlens-hazel.vercel.app/demo](https://reviewlens-hazel.vercel.app/demo)**

> **Status:** built and deployed as a SaaS prototype, then paused. Every audit called a paid scraping service (Bright Data) and the Gemini API, so running it without paying users was not sustainable. The public site now runs as a demo: live audits, sign-up and login are switched off, and no payment system was ever connected. The demo uses sample data, processed by the same pipeline code, and makes no paid calls. See [Lessons learned](#lessons-learned).

![ReviewLens dashboard with sample data](docs/screenshots/dashboard.png)

| Defect clusters | Hinglish & Benglish decoder |
| --- | --- |
| ![Defect clusters](docs/screenshots/defects.png) | ![Hinglish and Benglish decoder](docs/screenshots/hinglish-decoder.png) |
| **Fake review check** | **Return-loss estimate** |
| ![Fake review check](docs/screenshots/fake-review-check.png) | ![Return-loss estimate](docs/screenshots/loss-estimate.png) |

*Screenshots show the demo's sample data: the products and reviews are invented.*

---

## What it does

| Feature | What the seller gets |
| --- | --- |
| **Defect clusters** | The 3–5 main problems in the reviews (for example "size mismatch" or "poor build quality"), each with real customer quotes, a likely cause, a factory fix and a listing fix. |
| **Hinglish / Benglish decoder** | Phrases like *"size chota"* or *"kharab build"* translated into clear English, with the problem they point to. |
| **Fake review radar** | Each review checked against 5 signals. Every flag can be explained, because it is rule-based, not a black box. |
| **Return-loss estimate (₹)** | An estimate of the monthly and annual money lost to returns for each defect, with every assumption visible. |
| **AI competitor suggestions** | Likely category leaders and their strengths, clearly labelled as AI suggestions, not measured data. |
| **SaaS features** | Sign-up/login, roles (viewer, analyst, org admin, superadmin), 3 plans with quotas, an admin console, saved audits and PDF executive reports. |

---

## How it works

```mermaid
flowchart LR
    A[Product URL] --> B[Fetch pages<br/>Bright Data Web Unlocker]
    B --> C{Extract reviews}
    C -->|1| C1[Hydration JSON<br/>__NEXT_DATA__ / __INITIAL_STATE__]
    C -->|2| C2[HTML selectors<br/>Cheerio]
    C -->|3| C3[Gemini fallback<br/>self-healing extraction]
    C1 & C2 & C3 --> D[Clean + de-duplicate reviews]
    D --> E[Map: Gemini on batches of 100<br/>in parallel, JSON output]
    E --> F[Reduce: merge clusters,<br/>Hinglish decodes, sentiment]
    D --> G[Fake review radar<br/>5 weighted signals]
    F --> H[Return-loss model ₹]
    F & G & H --> I[Dashboard + PDF report<br/>saved in Supabase]
```

**1. Review collection, in 3 levels.** Marketplace pages change often, so the scraper tries the most reliable source first:
1. the page's hidden JSON state (`__NEXT_DATA__`, `__INITIAL_STATE__`),
2. HTML card selectors with Cheerio,
3. if both fail, Gemini reads the cleaned page and extracts the reviews ("self-healing").

**2. Map-reduce AI analysis.** Reviews are split into batches of 100 and sent to Gemini in parallel (`Promise.allSettled`), asking for strict JSON (`responseMimeType: application/json`, temperature 0.2). Each reply is parsed and validated, and there is a model fallback chain (`gemini-2.5-flash` → `gemini-2.0-flash` → `gemini-1.5-flash`). The reduce step merges the batches. If the AI step fails completely, a **keyword-based fallback** counts how many real reviews mention build, size or packaging problems, so every number shown is still backed by reviews.

**3. Fake review radar** (`src/lib/fakeReview.ts`). Deterministic, so the same reviews always give the same verdict.

| Signal | Weight | Fires when |
| --- | --- | --- |
| `duplicate_text` | 0.45 | The same text appears in more than one review |
| `temporal_spike` | 0.25 | A day has 3× the average daily review volume |
| `generic_five_star` | 0.20 | A 5★ review with 6 words or fewer |
| `unverified_extreme` | 0.20 | A 1★ or 5★ rating from an unverified buyer |
| `template_vocabulary` | 0.25 | The same phrasing repeated across other 5★ reviews |

A review is flagged when its total weight reaches **0.45**.

**4. Return-loss model** (`src/lib/bleed.ts`).

```
Monthly loss per defect = selling price × (1 + reverse logistics 18%)
                          × estimated monthly orders
                          × return-risk factor for the defect
                          × share of reviews mentioning the defect
```

- Monthly orders are backed out from the review count, assuming **1.5% of buyers write a review** (the low end of the usual 1–3% range, so the loss is under- rather than over-stated).
- Return-risk factors come from a defect taxonomy (`src/lib/taxonomy.ts`) that admins can extend.
- If the live price can't be read, the result is marked as **estimated** instead of showing a made-up figure.

---

## Tech stack

| Layer | Tools |
| --- | --- |
| App | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Recharts |
| AI | Google Gemini (`@google/generative-ai` + REST), structured JSON output; OpenAI client available |
| Data collection | Bright Data Web Unlocker, Cheerio |
| Backend / DB | Supabase (Postgres, Auth, Row Level Security), Next.js server actions and API routes |
| Auth | Supabase Auth, NextAuth (Google), signed operator session cookie, role-based access control |
| Reports | jsPDF |
| Testing | Playwright smoke tests, pipeline verification scripts |

---

## Project structure

```
src/
  app/
    page.tsx              Landing page + pricing
    demo/                 Public demo with sample data (no login, no paid calls)
    dashboard/            Seller dashboard
    admin/                Admin console (users, plans, taxonomy)
    api/analyze/          Main analysis endpoint
    actions.ts            Server actions: run audit, enforce quotas, save results
  components/
    ExecutiveConsole.tsx  Audit result view (defects, playbook, Hinglish, reviews, competitors, fake review radar)
    KPICards.tsx, RiskRadar.tsx, AuditModal.tsx
  lib/
    scraper.ts            3-level review extraction
    analyzer.ts           Map-reduce Gemini pipeline
    fakeReview.ts         5-signal fake review radar
    bleed.ts              Return-loss model
    taxonomy.ts           Defect taxonomy and return-risk factors
    pricing.ts            Plans and quotas (single source of truth)
    pdfExport.ts          PDF executive report
    liveAudits.ts         Switch that keeps paid live audits off unless enabled
    demo/                 Sample audits used by /demo
    auth/                 RBAC, session, route guards
supabase/
  migrations/             Schema (profiles, plans, subscriptions, taxonomy, audit logs) and seed data
  schema.sql              Analyses table
scripts/                  Seeding, demo-data generation and end-to-end verification scripts
```

---

## Run it locally

```bash
git clone https://github.com/mrinalepgp/reviewlens.git
cd reviewlens
npm install
cp .env.example .env.local   # then fill in your own keys
npm run dev                  # http://localhost:3000
```

To explore the UI only, open http://localhost:3000/demo. It needs no keys.

To run real audits you need:
- a Supabase project: run the files in `supabase/migrations/` in the SQL editor,
- a Gemini API key,
- a Bright Data Web Unlocker key and zone, for live review collection,
- `LIVE_AUDITS_ENABLED=true` in `.env.local`. It is off by default because each audit costs money. While it is off, the app runs as a public demo: sign-up, login, the dashboard and the admin console redirect to `/demo`.

The demo data is generated by `npx tsx scripts/generate-demo-data.ts`. It runs invented reviews through the real analysis code, with the Gemini call replaced by a fixed answer.

Optional: set passwords in `.env.local` and run `npx tsx scripts/seed-users.ts` to create a test admin and a test free user. No credentials are stored in this repository.

---

## Lessons learned

1. **Cost is a feature.** Each audit paid for page fetching and for AI calls. With no paying users, the bill grew with every test. Next time I would cache results per product, send only negative and mixed reviews to the AI, use the smallest model that works, and set a hard monthly budget from day one.
2. **Never trust free-form AI output.** Asking for a fixed JSON schema, validating every reply and retrying with a fallback model made the pipeline reliable.
3. **Scrapers break, so plan for it.** Using three extraction levels, with AI as the last resort, kept the pipeline working when marketplace HTML changed.
4. **Show your assumptions.** For money figures, a clearly labelled estimate builds more trust than a precise-looking number.

## Security notes

- No API keys or passwords are stored in this repository. Configuration comes from environment variables (see `.env.example`).
- The public deployment runs in demo mode and has no scraping or AI keys configured, so it cannot make paid calls.
- Supabase Row Level Security limits every user to their own data; protected routes and server actions re-check the session and role.

## Limitations

- The return-risk score is a heuristic based on the share of 1–2★ reviews, not a measured return rate.
- Competitor suggestions come from the AI's general knowledge of the category, not from competitor reviews.
- Amazon support is experimental. Flipkart and Meesho have dedicated extractors.
- Collecting reviews depends on a paid third-party service.

---

Built by **Mrinal Rath** · [LinkedIn](https://www.linkedin.com/in/mrinal-rath-b3110495/) · [GitHub](https://github.com/mrinalepgp)

Licensed under the [MIT License](LICENSE).
