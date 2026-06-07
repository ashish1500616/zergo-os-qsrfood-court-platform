# Impeccable setup (project)

This project includes the **Impeccable** CLI so we can run deterministic design-quality checks and keep UI polish from drifting over time.

## What’s installed
- `impeccable` (dev dependency)
- Local scripts in `package.json`
- `PRODUCT.md` and `DESIGN.md` at repo root (context files)

## Run locally

```bash
# Fast scan (regex-only)
npm run impeccable:detect

# Full scan (slower, more accurate)
npm run impeccable:detect:full

# JSON output (useful for CI)
npm run impeccable:detect:json
```

## What to fix first (recommended)
- Tap targets (<44px)
- Over-long line length in text blocks
- “AI slop” patterns (gratuitous gradients, glow, side-tab borders)
- Missing headings / hierarchy issues

## How to use the docs
Impeccable reads `PRODUCT.md` and `DESIGN.md` as context when used from an AI harness. Keep them updated when you change positioning, palette, typography, or tone.

Reference: https://impeccable.style/designing/

