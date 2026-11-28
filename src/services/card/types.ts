// What pages receive from the card service. Pages never see Prisma's own row shapes.

// Allowed values. These are the same values stored in the database enums.
export const ARCANAS = ["major", "minor"] as const;
export const SUITS = ["wands", "cups", "swords", "pentacles"] as const;
export const ELEMENTS = ["fire", "water", "air", "earth"] as const;
export const YES_NO_VALUES = ["yes", "no", "maybe"] as const;

export type Arcana = (typeof ARCANAS)[number];
export type Suit = (typeof SUITS)[number];
export type Element = (typeof ELEMENTS)[number];
export type YesNo = (typeof YES_NO_VALUES)[number];

// Each aspect has an upright and a reversed text
export const ASPECT_KEYS = ["love", "career", "spiritual", "mood"] as const;
export type AspectKey = (typeof ASPECT_KEYS)[number];

// The database stores these values as plain text, so TypeScript only sees "string".
// This turns a string into its exact type, and fails loudly if the database
// ever holds something unexpected.
export function parseOneOf<T extends string>(
  allowed: readonly T[],
  value: string,
  label: string,
): T {
  const match = allowed.find((item) => item === value);
  if (match === undefined) {
    throw new Error(`Unexpected ${label} in database: "${value}"`);
  }
  return match;
}
export type CardSummary = {
  slug: string;
  number: number;
  arcana: Arcana;
  suit: Suit | null;
  name: string;
  isFallback: boolean; // true when the requested language was missing and English is shown
};

export type CardDetail = CardSummary & {
  element: Element;
  planet: string | null;
  zodiacSigns: readonly string[];
  yesNo: YesNo;
  yesNoReversed: YesNo;
  keywordsUpright: readonly string[];
  keywordsReversed: readonly string[];
  aspects: Record<
    AspectKey,
    { upright: string | null; reversed: string | null }
  >;
};
