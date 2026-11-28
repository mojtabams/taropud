import { db } from "../../prisma/db";
import { pickTranslation } from "./pickTranslation";
import { ARCANAS, ELEMENTS, SUITS, YES_NO_VALUES, parseOneOf } from "./types";
import type { CardDetail, CardSummary } from "./types";

// The fields shared by the list and the detail page, built in one place.
function summarize(
  row: { slug: string; number: number; arcana: string; suit: string | null },
  name: string,
  isFallback: boolean,
): CardSummary {
  return {
    slug: row.slug,
    number: row.number,
    arcana: parseOneOf(ARCANAS, row.arcana, "arcana"),
    suit: row.suit === null ? null : parseOneOf(SUITS, row.suit, "suit"),
    name,
    isFallback,
  };
}

// All cards in their fixed order, named in the requested language.
export async function listCards(locale: string): Promise<CardSummary[]> {
  const rows = await db.orm.public.Card.include("translations")
    .orderBy((card) => card.sortOrder.asc())
    .all();

  return rows.flatMap((row) => {
    const picked = pickTranslation(row.translations, locale);
    if (!picked) return []; // a card with no translation at all is skipped
    return [summarize(row, picked.translation.name, picked.isFallback)];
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
    ...summarize(row, t.name, picked.isFallback),
    element: parseOneOf(ELEMENTS, row.element, "element"),
    planet: row.planet,
    zodiacSigns: row.zodiacSigns,
    yesNo: parseOneOf(YES_NO_VALUES, row.yesNo, "yesNo"),
    yesNoReversed: parseOneOf(
      YES_NO_VALUES,
      row.yesNoReversed,
      "yesNoReversed",
    ),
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
