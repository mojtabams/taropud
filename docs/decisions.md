# Architecture decisions

Short notes: what we chose and why. Add a new entry when a decision changes.

1. **Prisma 8 (release candidate).** Chosen to work with current technology. Risk: CLI and API may change before GA. Mitigation: exact versions pinned, all database access behind services, small commits before upgrades.
2. **PostgreSQL, not MongoDB.** The data is relational (card, translation, spread, reading, user).
3. **Request flow: page, API, service, Prisma.** Route handlers only validate input and call a service. Easy to trace and debug.
4. **Card data is separate from reading logic.** A reading stores only the card id, orientation and position, never a copy of the meaning.
5. **Translations in one table.** `CardTranslation` has one row per card per locale. `locale` is a free string so new languages (even constructed ones) need no schema change. UI text lives in message files (planned: next-intl).
6. **Card identity.** Stable `slug` (e.g. `the-fool`), tarot `number` (The Fool is 0), plus arcana and suit. 78 cards: 22 major, 56 minor.
7. **Spread model from day one.** Version 1 only offers a single-card spread, but the structure supports many cards.
8. **`userId` on Reading from day one,** nullable until authentication exists.
9. **Interpretation in four layers:** static card text, position meaning, combination rules, narration. Combinations are composed from small pieces, never written by hand per combination.
10. **AI comes later,** in its own module behind the same interpretation interface (source: AI).
11. **Repository language is English;** license undecided (all rights reserved).
12. **Prisma Composer is deploy tooling, not used in development.** The template added Prisma Composer, Alchemy (beta) and deploy scripts. `npm run dev:composer` is not supported on Windows yet (`DEV.PLATFORM_UNSUPPORTED`), so we develop with `npm run dev` against our own PostgreSQL. The Composer files (`module.ts`, `service.ts`, `src/prisma/composer.ts`, the `composer` block in `prisma.config.ts`) stay untouched for now. Revisit when choosing hosting; removal goes in its own commit.
