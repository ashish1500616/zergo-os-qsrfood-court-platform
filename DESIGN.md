# DESIGN

## Direction
Clean, modern “product” lane. High contrast, readable typography, minimal decoration.

## Principles
- Readability first (line-length, spacing, hierarchy)
- Mobile-first (tap targets ≥ 44px for primary actions)
- Intentional motion only (no “demo-y” animations)
- Trust-building details (real proof, real contact details)

## Tokens (existing)
- Tailwind + shadcn/ui primitives
- `siteConfig` env-driven public settings:
  - `NEXT_PUBLIC_CALENDLY_URL`
  - `NEXT_PUBLIC_WHATSAPP_NUMBER`
  - contact email/phone

## Lead capture + feedback
- All forms submit to `POST /api/leads`
- Toasts via Sonner provider (keep success/error copy short)

## Integration notes
- Calendly should always use the env-driven URL (no placeholders)
- Founder notifications are optional and must be env-configured (do not hardcode emails)

