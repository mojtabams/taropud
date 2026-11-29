import { readdirSync, readFileSync } from "node:fs";
import { db } from "../src/prisma/db.ts";
import {
  cardTextSchema,
  translationFileSchema,
} from "../src/data/translation.ts";

// Usage: npm run seed:translations -- fa
// Adds the texts in data/translations/<locale>/*.json to the database.
// It only ADDS missing rows. To apply corrections you made in the files, first run
//   DELETE FROM card_translation WHERE locale = 'fa';
// in psql, then run this script again.

const locale = process.argv[2];
if (!locale) {
  console.error(
    "Usage: npm run seed:translations -- <locale>   (for example: fa)",
  );
  process.exit(1);
}

const DIR = new URL(`../data/translations/${locale}/`, import.meta.url);

async function main() {
  // 1. Read and validate every file. Bad or duplicated data stops the script here.
  const texts = new Map<string, ReturnType<typeof cardTextSchema.parse>>();
  for (const file of readdirSync(DIR).filter((name) =>
    name.endsWith(".json"),
  )) {
    const content = translationFileSchema.parse(
      JSON.parse(readFileSync(new URL(file, DIR), "utf8")),
    );
    for (const [slug, text] of Object.entries(content)) {
      if (texts.has(slug))
        throw new Error(`Card "${slug}" appears twice (see ${file})`);
      texts.set(slug, text);
    }
  }
  console.log(`Read ${texts.size} cards for "${locale}"`);

  // 2. Every slug must be a real card
  const cards = await db.orm.public.Card.select("id", "slug").all();
  const idBySlug = new Map(cards.map((card) => [card.slug, card.id]));
  for (const slug of texts.keys()) {
    if (!idBySlug.has(slug)) throw new Error(`Unknown card slug: ${slug}`);
  }
  console.log(
    `Cards still without "${locale}" text: ${idBySlug.size - texts.size}`,
  );

  // 3. Add only the rows that are missing
  const existing = await db.orm.public.CardTranslation.where({ locale })
    .select("cardId")
    .all();
  const translatedIds = new Set(existing.map((row) => row.cardId));

  const rows = [...texts].flatMap(([slug, text]) => {
    const cardId = idBySlug.get(slug)!;
    return translatedIds.has(cardId) ? [] : [{ cardId, locale, ...text }];
  });

  if (rows.length > 0) await db.orm.public.CardTranslation.createAll(rows);
  console.log(
    `Translations (${locale}): ${rows.length} added, ${translatedIds.size} already existed`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
