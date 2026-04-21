## Product
Money Saarthi — Indian F&O trading analytics for retail traders

## Stack
Next.js 15 / TS / Tailwind v4 / Motion v12 / shadcn / Supabase / Upstash / FastAPI / Razorpay

## Protected files — ALWAYS ask before modifying
- package.json, tsconfig.json, biome.json, next.config.ts
- src/app/layout.tsx
- src/lib/supabase/**
- src/lib/compliance/**
- CLAUDE.md

## Hard rules
- Every AI-generated market output MUST end with SEBI disclaimer via src/lib/compliance/disclaimer.ts
- Pricing in INR only (never USD). Format via src/lib/format/inr.ts
- Numbers use JetBrains Mono + tabular-nums. UI text uses DM Sans.
- Bull = #00C853, Bear = #FF3B30, Accent = #D4AF37 (gold)
- Never call .reduce() without an initialValue. Biome rule enforced.
- Every widget wrapped in ErrorBoundary with retry
- Every data display has empty state + error state + loading skeleton
