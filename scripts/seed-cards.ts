import { readFileSync } from "node:fs";
import { db } from "../src/prisma/db.ts";
import { mapTarotooCard } from "../src/data/tarotoo.ts";

const DATASET = new URL("../data/tarotoo/cards.json", import.meta.url);

async function main() {
  // 1. Read and validate every entry. Bad data stops the script here.
  const raw: unknown[] = JSON.parse(readFileSync(DATASET, "utf8"));
  const mapped = raw.map(mapTarotooCard);
  console.log(`Read ${mapped.length} cards from the dataset`);

  // 2. Insert only the cards that are not in the database yet
  const existingCards = await db.orm.public.Card.select("slug").all();
  const existingSlugs = new Set(existingCards.map((card) => card.slug));

  const newCards = mapped
    .filter(({ card }) => !existingSlugs.has(card.slug))
    .map(({ card }) => card);

  if (newCards.length > 0) {
    await db.orm.public.Card.createAll(newCards);
  }
  console.log(
    `Cards: ${newCards.length} added, ${existingSlugs.size} already existed`,
  );

  // 3. Look up the database id of every card, so translations can point at it
  const allCards = await db.orm.public.Card.select("id", "slug").all();
  const idBySlug = new Map(allCards.map((card) => [card.slug, card.id]));

  // 4. Insert only the English translations that are missing
  const existingTranslations = await db.orm.public.CardTranslation.where({
    locale: "en",
  })
    .select("cardId")
    .all();
  const translatedIds = new Set(existingTranslations.map((row) => row.cardId));

  const newTranslations = mapped.flatMap(({ card, translation }) => {
    const cardId = idBySlug.get(card.slug);
    if (cardId === undefined)
      throw new Error(`Card not found in database: ${card.slug}`);
    if (translatedIds.has(cardId)) return [];
    return [{ cardId, ...translation }];
  });

  if (newTranslations.length > 0) {
    await db.orm.public.CardTranslation.createAll(newTranslations);
  }
  console.log(`Translations (en): ${newTranslations.length} added`);
}

main()
  .then(() => process.exit(0)) // exit explicitly so an open connection cannot keep the script alive
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
