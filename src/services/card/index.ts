import { db } from "../../prisma/db";
import { pickTranslation } from "./pickTranslation";
import type { CardDetail, CardSummary } from "./types";

// All cards in their fixed order, named in the requested language.
export async function listCards(locale: string): Promise<CardSummary[]> {
  const rows = await db.orm.public.Card.include("translations")
    .orderBy((card) => card.sortOrder.asc())
    .all();

  return rows.flatMap((row) => {
    const picked = pickTranslation(row.translations, locale);
    if (!picked) return []; // a card with no translation at all is skipped

    return [
      {
        slug: row.slug,
        number: row.number,
        arcana: row.arcana,
        suit: row.suit,
        name: picked.translation.name,
        isFallback: picked.isFallback,
      },
    ];
  });
}

// One card with everything the detail page shows, or null if the slug is unknown.
export async function getCardBySlug(
  slug: string,
  locale: string,
): Promise<CardDetail | null> {
  const row = await db.orm.public.Card.where({ slug })
    .include("translations")
    .first();
  if (!row) return null;

  const picked = pickTranslation(row.translations, locale);
  if (!picked) return null;
  const t = picked.translation;

  return {
    slug: row.slug,
    number: row.number,
    arcana: row.arcana,
    suit: row.suit,
    name: t.name,
    isFallback: picked.isFallback,
    element: row.element,
    planet: row.planet,
    zodiacSigns: row.zodiacSigns,
    yesNo: row.yesNo,
    yesNoReversed: row.yesNoReversed,
    keywordsUpright: t.keywordsUpright,
    keywordsReversed: t.keywordsReversed,
    aspects: {
      love: { upright: t.loveUpright, reversed: t.loveReversed },
      career: { upright: t.careerUpright, reversed: t.careerReversed },
      spiritual: { upright: t.spiritualUpright, reversed: t.spiritualReversed },
      mood: { upright: t.moodUpright, reversed: t.moodReversed },
    },
  };
}
