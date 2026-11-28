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
- Planned: next-intl, Tailwind CSS, Zod, Vitest

## Development

Direct mode needs a `DATABASE_URL` environment variable pointing to a PostgreSQL database:

```
npm install
npm run dev
```

### Changing the data model

Edit the `.prisma` files in `src/prisma/models/` (every file must start with `// use prisma-8`), then:

```
npm run contract:emit
npm run migration:plan -- --name <short_description>
npm run migrate -- --advance-ref db
npm run db:verify
```

## Docs

- [Roadmap](docs/roadmap.md)
- [Architecture decisions](docs/decisions.md)

## License

All rights reserved for now. A license will be chosen later.
