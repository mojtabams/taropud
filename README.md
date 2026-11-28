# TaroPud

A free-form reading of fate's warp and weft: a multilingual tarot web app.

> Status: early development. See the [roadmap](docs/roadmap.md).

## What it will be

- **Card dictionary**: all 78 cards with upright and reversed meanings, in several languages.
- **Readings**: draw a card and get an interpretation that depends on its orientation and position.
- **Interpretation of your own cards**: you pick the cards, we interpret them.
- **User area**: reading history, a daily card, and more later.

## Tech stack

- Next.js 16, React 19, TypeScript
- Prisma 8 (release candidate) with PostgreSQL
- next-intl for languages (English and Persian for now)
- Planned: Zod, Vitest

## Getting started

Requirements: Node.js 24 or newer and a local PostgreSQL database.

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your database.
2. Install and run:

```
npm install
npm run dev
```

3. Open `http://localhost:3000/en` or `http://localhost:3000/fa`.

Note: the template's `npm run dev:composer` is not used. It is deploy tooling and is not supported on Windows yet.

## Project structure

```
src/
  app/[locale]/     pages (one copy per language)
  i18n/             languages: routing, request config, text direction
  prisma/models/    one .prisma file per model
  prisma/           database client and generated contract
messages/           interface texts, one JSON file per language
migrations/         database migrations (generated, committed)
docs/               roadmap, decisions, migration playbook
```

Planned request flow: page, API route, service, Prisma. Route handlers only validate input and call a service.

## Changing the data model

Edit the `.prisma` files in `src/prisma/models/` (every file must start with `// use prisma-8`), then:

```
npm run contract:emit
npm run migration:plan -- --name <short_description>
npm run migrate -- --advance-ref db
npm run db:verify
```

See [docs/migrations.md](docs/migrations.md) if something goes wrong.

## Adding a language

1. Add the locale to `src/i18n/routing.ts`.
2. Add `messages/<locale>.json` with the same keys as `en.json`.
3. If it is written right to left, add it to `src/i18n/direction.ts`.

## Seeding the card data

After the migrations are applied:

```
npm run seed:cards
```

It reads `data/tarotoo/cards.json` and adds the 78 cards with their English translation. It is safe to run again: it only adds what is missing.

## Docs

- [Roadmap](docs/roadmap.md)
- [Architecture decisions](docs/decisions.md)
- [Migration playbook](docs/migrations.md)

## License

All rights reserved for now. A license will be chosen later.
