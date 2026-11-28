// What pages receive from the card service. Pages never see Prisma's own row shapes.

export type Arcana = "major" | "minor";
export type Suit = "wands" | "cups" | "swords" | "pentacles";
export type Element = "fire" | "water" | "air" | "earth";
export type YesNo = "yes" | "no" | "maybe";

// Each aspect has an upright and a reversed text
export const ASPECT_KEYS = ["love", "career", "spiritual", "mood"] as const;
export type AspectKey = (typeof ASPECT_KEYS)[number];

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
