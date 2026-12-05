# MSN Safety Nets

Website for **MSN Safety Nets** (`https://msnsafetynets.in`), serving apartments, villas, and commercial buildings across **Hyderabad & Secunderabad, Telangana**.

## Confirmed Offerings
- **Polymer Safety Netting**: Balcony Safety Nets, Children Safety Nets, Pet Safety Nets, Pigeon Safety Nets
- **Marine Stainless Grills**: Balcony Invisible Grills, Window Invisible Grills

## Project Structure
- `lib/data/` — Single source of truth for contact details (`site.ts`), warranty (`claims.ts`), pricing (`pricing.ts`), offers (`offers.ts`), and placeholder gallery state (`projects.ts`).
- `lib/validation.ts` — Shared client & server validation for the inquiry form (`/api/lead`).
- `lib/schema.ts` & `lib/tracking.ts` — JSON-LD structured data and env-gated gtag conversion tracking.
- `docs/` — Design system tokens (`DESIGN.md`), tracking setup (`TRACKING.md`), and placeholder photo inventory (`IMAGES-TO-REPLACE.md`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification Commands

```bash
npm run lint
node scripts/similarity-check.js
npm run build
```

See `.env.example` for environment variables (`NEXT_PUBLIC_SITE_URL`, pending `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`, and `RESEND_API_KEY` / `LEAD_TO_EMAIL`).
