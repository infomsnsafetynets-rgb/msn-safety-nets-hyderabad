# Analytics, Verification & Conversion Tracking Guide

The primary Google tag container (`GTM-MPMNPL5D`) is loaded once in `app/layout.tsx` inside `<head>`. Additional optional GA4/Ads config IDs (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`) remain environment-driven in `components/TrackingProvider.tsx` without injecting a duplicate Google tag loader.

---

## 1. Environment Variables (`.env.local` / Hosting Env)

| Variable | Status | Effect When Non-Empty |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://msnsafetynets.in` | Base URL for canonicals, Open Graph, `robots.ts`, `sitemap.ts`, and JSON-LD `@id` |
| `NEXT_PUBLIC_GSC_VERIFICATION` | **ACTIVE** | Verified in `app/layout.tsx` (`kd4nGPhUnIodBdMqvgJ-4SVHnKd-RTsVEmolmP3f4Mc`) + `public/googlef268b1d8374e8031.html` |
| `GTM-MPMNPL5D` | **ACTIVE** | Primary Google tag loaded once in `app/layout.tsx` `<head>` |
| `NEXT_PUBLIC_GA4_ID` | **OPTIONAL** | Configures extra GA4 property (`G-...`) via `TrackingProvider.tsx` |
| `NEXT_PUBLIC_ADS_ID` | **OPTIONAL** | Configures extra Google Ads conversion tag (`AW-...`) via `TrackingProvider.tsx` |

> Never commit `.env` or `.env.local` (both are covered by `.env*` in `.gitignore`). Keep placeholder templates in `.env.example` only.

---

## 2. Tracking Utility (`lib/tracking.ts` + `components/TrackingProvider.tsx`)

- **Safe No-Op Guarantee**: All helper calls (`trackPhoneClick`, `trackWhatsAppClick`, `trackFormSubmit`) return cleanly with zero runtime errors if `window.gtag` is not loaded.
- **Unblocked Actions**: No consent banner blocks or disables `tel:` or `https://wa.me/` links.
- **Attribution Persistence**: On initial load and route transitions, `captureAttributionFromUrl()` captures `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and `gclid` from `window.location.search` and stores them in `sessionStorage` (`msn_attribution_v1`) so inner-page conversions preserve landing campaign parameters.

---

## 3. Event Schema

| Event Name | Trigger Condition | Payload Fields |
| :--- | :--- | :--- |
| `phone_click` | Any click on a `tel:` anchor across Navbar, Mobile Sticky Bar (`source: "sticky_bar"`), Hero, Service/Location templates, Calculator (`source: "estimate_calculator"`), Floating Dial button, or Footer | `page`, optional `service`, optional `locality`, optional `source`, plus stored `utm_*` & `gclid` |
| `whatsapp_click` | Any click on a `wa.me/` anchor including Mobile Sticky Bar (`source: "sticky_bar"`) and `components/EstimateWidget.tsx` (`source: "estimate_calculator"`, selected `service` & `locality`) | `page`, `service`, `locality`, optional `source`, plus stored `utm_*` & `gclid` |
| `form_submit` | Fired **only** in `components/LeadForm.tsx` after confirmed HTTP `200` JSON success (`ok: true`) from `/api/lead` | `page`, selected `service`, selected `locality`, plus stored `utm_*` & `gclid` |

---

## 4. Pending Client Setup Checklist
1. Verify domain ownership (`https://msnsafetynets.in`) in Google Search Console via DNS TXT record or `NEXT_PUBLIC_GSC_VERIFICATION`.
2. Create a GA4 property (`G-...`) for MSN Safety Nets and assign `NEXT_PUBLIC_GA4_ID` in deployment environment variables.
3. Optional: If running Google Ads campaigns, assign `NEXT_PUBLIC_ADS_ID` (`AW-...`) and link GA4 conversions (`phone_click`, `whatsapp_click`, `form_submit`).
4. Confirm FormSubmit activation email on `info.msnsafetynets@gmail.com` when testing the live Contact form submission.
