# Roadmap

`[x]` done, `[ ]` planned. Each phase ends with something that runs end to end.

## Phase 0: Foundation

- [x] Scaffold (Next.js + Prisma 8 RC + PostgreSQL)
- [x] Public repository, database connection verified
- [x] README, roadmap, decisions

## Phase 1: Card dictionary (the core)

- [x] Models: Card, CardTranslation (one row per card per locale)
- [x] Language skeleton: next-intl, `/en` and `/fa`, right-to-left support
- [x] Pick an open dataset; audit all 78 cards and check the text license
- [ ] Check image licenses and choose a card image set (public domain scans)
- [x] Add dataset-dependent columns to Card (element, planet, zodiac, yes/no) by migration
- [x] Seed script
- [x] `services/card`
- [x] Pages: card list and card detail (English fallback when a translation is missing)
- [x] Remove the template's demo code (User and Post models, `users.ts`, `seed.ts`)
- [ ] Card images (public domain 1909 scans, license recorded per source)
- [ ] Persian card texts (AI draft, reviewed by a native speaker)
- [ ] Cross-check Tarotoo against a second source (e.g. Deckaura): list disagreements, merge keywords

## Phase 2: Single-card reading

- [ ] Models: Spread, SpreadPosition, Reading, ReadingCard (userId nullable)
- [ ] "Single card" spread as seed data
- [ ] Draw service (random card + orientation)
- [ ] Interpretation interface, first implementation: static
- [ ] Page: draw a card and read it

## Phase 3: Users

- [ ] Authentication
- [ ] Reading history
- [ ] Daily card (deterministic from userId + date; tone by time of day)

## Phase 4: More spreads and self-picked cards

- [ ] Three-card and other preset spreads with position meanings
- [ ] Interpret cards the user picked themselves (method: SELF_PICKED)
- [ ] Rules layer: reversed cards, element relations, neighbour synergy

## Phase 5: Journal and sharing

- [ ] Reading visibility (private / link / public)
- [ ] Personal journal

## Phase 6: Extras (ideas, to be discussed)

- [ ] AI interpretation as a separate module (source: AI)
- [ ] Avatar storyteller, symbolism lessons
- [ ] Constructed languages as extra locales

## Ongoing

- Tests for services, CI, small commits with Conventional Commit messages
