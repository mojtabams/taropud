# Architecture decisions

Short notes: what we chose and why. Add a new entry when a decision changes.

1. **Prisma 8 (release candidate).** Chosen to work with current technology. Risk: CLI and API may change before GA. Mitigation: exact versions pinned, all database access behind services, small commits before upgrades.
2. **PostgreSQL, not MongoDB.** The data is relational (card, translation, spread, reading, user).
3. **Request flow: page, API, service, Prisma.** Route handlers only validate input and call a service. Easy to trace and debug.
4. **Card data is separate from reading logic.** A reading stores only the card id, orientation and position, never a copy of the meaning.
5. **Translations in one table.** `CardTranslation` has one row per card per locale. `locale` is a free string so new languages (even constructed ones) need no schema change. Interface text lives in `messages/*.json` (next-intl).
6. **Card identity.** Stable `slug` (e.g. `the-fool`), tarot `number` (The Fool is 0), plus arcana and suit, and a global `sortOrder`. 78 cards: 22 major, 56 minor.
7. **Spread model from day one.** Version 1 only offers a single-card spread, but the structure supports many cards.
8. **`userId` on Reading from day one,** nullable until authentication exists.
9. **Interpretation in four layers:** static card text, position meaning, combination rules, narration. Combinations are composed from small pieces, never written by hand per combination.
10. **AI comes later,** in its own module behind the same interpretation interface (source: AI).
11. **Repository language is English;** license undecided (all rights reserved).
12. **Prisma Composer is deploy tooling, not used in development.** The template added Prisma Composer, Alchemy (beta) and deploy scripts. `npm run dev:composer` is not supported on Windows yet (`DEV.PLATFORM_UNSUPPORTED`), so we develop with `npm run dev` against our own PostgreSQL. The Composer files (`module.ts`, `service.ts`, `src/prisma/composer.ts`, the `composer` block in `prisma.config.ts`) stay untouched for now. Revisit when choosing hosting; removal goes in its own commit.
13. **Languages from day one.** next-intl with a `[locale]` URL segment (`/en`, `/fa`). Doing it before building pages avoids moving every page later. Text direction is decided in one place (`src/i18n/direction.ts`).
14. **Missing translation falls back to English.** If a card has no row for the requested locale, show the English one instead of an error.
15. **IDs.** Reference data (card, spread) uses auto-increment integers. User-generated data (user, reading) will use UUIDs so shared reading links cannot be guessed.
16. **Commits.** Conventional Commits, one purpose per commit, explicit paths in `git add`. Never commit `.env`.
17. **Tailwind CSS 4 with logical utilities.** Use `ms-`, `ps-`, `border-s`, `text-start` instead of left/right classes, so one layout works in both left-to-right and right-to-left languages. Versions pinned.
18. **Orientation is a boolean.** In a reading, each drawn card has `isReversed` (default false). Card content keeps separate upright and reversed texts; the reading only decides which one to show.
19. **One English source for now.** Tarotoo is the only card dataset. Its texts are keyword-level, so the narrative layer is written by us later. Cross-checking against a second dataset (e.g. Deckaura) is deferred; if both share an origin, agreement would prove nothing anyway.
