# Zergo OS Website Audit Report

**Date:** June 6, 2026  
**Site:** https://www.usezergo.com (local dev verified)  
**Scope:** Startup-critical features — lead capture, forms, navigation, missing pages, integrations

---

## Executive Summary

The Zergo OS site is a polished single-page marketing site for a QSR/food court SaaS product. Before this audit, **most forms were non-functional** — they showed success toasts via `setTimeout` without saving or sending data anywhere. Toast notifications themselves didn't render because the Sonner `<Toaster />` was never mounted.

**Fixes applied in this session:**
- Unified `/api/leads` endpoint for all 12 form types
- All forms wired to real API submissions
- Sonner toast provider mounted
- Lead capture section added to homepage
- Mobile navigation, exit-intent popup wired
- Missing pages created (Privacy, Terms, Careers)
- Broken `#about` anchor fixed
- SEO metadata updated
- Brochure download bug fixed (`result.data.downloadUrl`)

**Still needs your action:** CRM/email integration, real contact details, WhatsApp number, analytics, and Supabase persistence.

---

## What Works Now ✅

| Feature | Status | Notes |
|---------|--------|-------|
| Hero demo form | ✅ Working | Submits to `/api/leads` type `demo` |
| Hero sales drawer | ✅ Working | Submits to `/api/leads` type `sales` |
| Feature interest forms | ✅ Working | 6 feature cards → `feature_interest` |
| Persona contact form | ✅ Working | `persona_contact` with persona metadata |
| Pilot request form | ✅ Working | `pilot` type |
| Pilot application modal | ✅ Working | `pilot_application` type |
| Free trial signup | ✅ Working | `trial` type |
| Enterprise contact | ✅ Working | `enterprise` type |
| Footer demo / early access / contact | ✅ Working | All three modals submit to API |
| Callback form (Lead Capture) | ✅ Working | `callback` type |
| Brochure download | ✅ Working | Opens PDF after email capture |
| Calendly links | ✅ Working | Uses `NEXT_PUBLIC_CALENDLY_URL` env var |
| Toast notifications | ✅ Working | Sonner mounted via Providers |
| Mobile hamburger menu | ✅ Working | Visible on screens < md |
| Exit-intent popup | ✅ Working | Shows once per session on mouse exit |
| Currency converter | ✅ Working | INR default, live rates |
| Health check API | ✅ Working | `/api/health` for DigitalOcean |
| Privacy / Terms / Careers pages | ✅ Working | No more 404s |
| `#about` anchor | ✅ Fixed | Points to footer section |
| SEO metadata | ✅ Fixed | Proper title, description, OpenGraph |

---

## What Was Broken (Root Causes)

### 1. Forms showed fake success
Every form except callback/brochure used `setTimeout` to simulate API calls. Data was **never persisted, emailed, or logged structurally**.

### 2. Toasts never appeared
`toast()` from Sonner was called in 10+ components, but `<Toaster />` was not in `layout.tsx`. Users saw no feedback on submission.

### 3. Lead capture section orphaned
`LeadCaptureSection.tsx` — the only component with working API calls — was **never imported** on the homepage.

### 4. Brochure download bug
API returned `{ data: { downloadUrl } }` but client checked `result.downloadUrl` (wrong nesting). PDF never opened.

### 5. Mobile nav missing
`MobileNavigation.tsx` existed but wasn't rendered. Mobile users had no way to navigate.

### 6. Broken links
- `#about` — no element with that ID
- `/careers`, `/privacy`, `/terms` — pages didn't exist

### 7. Placeholder integrations
- Calendly: hardcoded `your-link`
- WhatsApp: hardcoded `your-number`
- Contact email/phone: placeholder values

---

## What's Still Missing / Needs Improvement ⚠️

### Critical (do before launch)

| Item | Priority | Recommendation |
|------|----------|----------------|
| **Lead persistence** | P0 | Connect `/api/leads` to Supabase, HubSpot, or SendGrid so leads aren't lost on server restart |
| **Email notifications** | P0 | Send confirmation to user + alert to sales team on every submission |
| **Real contact details** | P0 | Replace `hello@zergo.com`, `(555) 012-3456` with real Zergo contact info |
| **WhatsApp number** | P1 | Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in production env (button hidden until set) |
| **Analytics** | P1 | Wire `NEXT_PUBLIC_GA_ID` / GTM in layout for conversion tracking |
| **Calendly verification** | P1 | Confirm `https://calendly.com/zergo-ltd/` is the correct live URL |

### Important (post-launch)

| Item | Priority | Recommendation |
|------|----------|----------------|
| **Newsletter signup** | P2 | No email list capture exists — add to footer or exit popup |
| **Login portal** | P2 | "Log in" shows "coming soon" toast — build or link to app |
| **CRM dashboard** | P2 | View/manage leads from Supabase or HubSpot |
| **reCAPTCHA / honeypot** | P2 | Prevent spam submissions on public forms |
| **A/B testing** | P3 | Test CTA copy, form placement, exit popup timing |
| **Case study proof** | P3 | KPI numbers in ValidationAndCaseStudy appear fabricated — add real customer data or disclaimers |
| **LinkedIn URL** | P3 | Verify `linkedin.com/company/zergo` is correct |

### Technical debt

| Item | Notes |
|------|-------|
| Duplicate API routes | `/api/callback` and `/api/brochure` still exist but forms now use `/api/leads` — consider deprecating |
| Supabase in env but unused | Keys in `.env.example` but no `@supabase/supabase-js` dependency |
| Secrets in repo | Supabase anon key visible in `.env.example` — rotate if repo is public |
| Default README | Still create-next-app boilerplate — update with project docs |
| Visual edits tooling | `component-tagger-loader` in next.config adds build complexity |
| Rate limiting | In-memory only — resets on deploy; use Redis for production |

---

## Form Inventory

| Form | Location | API Type | Required Fields |
|------|----------|----------|-----------------|
| Book a Demo | Hero, Footer CTA | `demo` | name, email, company |
| Talk to Sales | Hero drawer | `sales` | name, email, company |
| Feature Interest | Features grid (×6) | `feature_interest` | email, outletSize |
| Persona Contact | Who It's For tabs | `persona_contact` | name, email, company, persona |
| Pilot Request | Process & Benefits | `pilot` | name, email, company |
| Pilot Application | Case Study section | `pilot_application` | contactName, email, outletType, stallCount, startDate |
| Free Trial | Pricing (Starter) | `trial` | firstName, lastName, email, businessName, phone |
| Enterprise Contact | Pricing (Enterprise) | `enterprise` | firstName, lastName, email, businessName |
| Early Access | Footer CTA | `early_access` | name, email, company |
| Contact Us | Footer | `contact` | name, email, message |
| Request Callback | Lead Capture | `callback` | name, email, phone |
| Brochure Download | Lead Capture | `brochure` | email |

All forms now POST to `POST /api/leads` with rate limiting (10 requests per 15 min per IP+email).

---

## Environment Variables Checklist

```bash
# Required for production
NEXT_PUBLIC_APP_URL=https://www.usezergo.com
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/zergo-ltd/

# Recommended
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@usezergo.com
NEXT_PUBLIC_CONTACT_PHONE=+91-XXXXXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# For lead persistence (not yet wired)
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
SENDGRID_API_KEY=...
```

---

## Recommended Next Steps

1. **Set production env vars** in DigitalOcean App Platform (Calendly, WhatsApp, contact details)
2. **Add Supabase leads table** and wire `/api/leads` to insert rows
3. **Add SendGrid** for email notifications on new leads
4. **Deploy and test** each form on production with real submissions
5. **Set up GA4** conversion events for `demo`, `trial`, `brochure` submissions
6. **Update README** with project-specific setup instructions

---

## Files Changed in This Fix

- `src/app/api/leads/route.ts` — new unified lead API
- `src/lib/submit-lead.ts` — client submission helper
- `src/lib/site-config.ts` — centralized env-based config
- `src/components/Providers.tsx` — ThemeProvider + Toaster
- `src/components/SiteNav.tsx` — nav with mobile menu
- `src/app/layout.tsx` — metadata + Providers
- `src/app/page.tsx` — wired all sections + components
- `src/app/privacy/page.tsx`, `terms/page.tsx`, `careers/page.tsx` — new pages
- All form components — wired to `submitLead()`
- `LeadCaptureSection.tsx` — fixed brochure bug + env-based Calendly
- `FloatingWhatsApp.tsx` — env-based, hidden if no number
- `ExitIntentPopup.tsx` — env-based Calendly URL
- `MobileNavigation.tsx` — Get Started scrolls to lead capture
- `.env.example` — added WhatsApp and contact vars
