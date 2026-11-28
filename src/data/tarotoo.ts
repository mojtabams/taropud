import { z } from "zod";

// Shape of one entry in data/tarotoo/cards.json.
// Fields we do not use (such as meaning_upright, which only repeats the keywords)
// are ignored.
export const tarotooCardSchema = z.object({
  id: z.number().int(),
  name: z.string().min(1),
  arcana: z.enum(["major", "minor"]),
  suit: z.enum(["wands", "cups", "swords", "pentacles"]).nullable(),
  number_numerology: z.number().int(),
  element: z.enum(["Fire", "Water", "Air", "Earth"]),
  planet: z.string().nullable(),
  zodiac: z.string().min(1),
  yes_no: z.enum(["yes", "no", "maybe"]),
  yes_no_reversed: z.enum(["yes", "no", "maybe"]),
  keywords_upright: z.array(z.string()),
  keywords_reversed: z.array(z.string()),
  love: z.string(),
  love_reversed: z.string(),
  career: z.string(),
  career_reversed: z.string(),
  spiritual: z.string(),
  spiritual_reversed: z.string(),
  mood: z.string(),
  mood_reversed: z.string(),
});

// Dataset spelling -> the value stored in our Element enum
const ELEMENTS = {
  Fire: "fire",
  Water: "water",
  Air: "air",
  Earth: "earth",
} as const;

const lower = (text: string) => text.trim().toLowerCase();

// "Light, curious, playful." -> "light, curious, playful"
// The dataset is inconsistent (some texts have a capital and a final period),
// so every short phrase is normalized the same way.
const cleanPhrase = (text: string) => lower(text).replace(/\.+$/, "");

// "Ace of Wands" -> "ace-of-wands"
function slugify(name: string) {
  return lower(name)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Turns one raw dataset entry into two plain objects:
// the language-independent card, and its English translation.
export function mapTarotooCard(input: unknown) {
  const raw = tarotooCardSchema.parse(input);

  const card = {
    slug: slugify(raw.name),
    number: raw.number_numerology, // Major 0-21, Minor 1-14 (same rule as our model)
    arcana: raw.arcana,
    suit: raw.suit,
    sortOrder: raw.id,
    element: ELEMENTS[raw.element],
    planet: raw.planet ? lower(raw.planet) : null,
    // "Aries, Leo, Sagittarius" -> ["aries", "leo", "sagittarius"]
    zodiacSigns: raw.zodiac.split(",").map(lower),
    yesNo: raw.yes_no,
    yesNoReversed: raw.yes_no_reversed,
  };

  const translation = {
    locale: "en",
    name: raw.name,
    keywordsUpright: raw.keywords_upright.map(cleanPhrase),
    keywordsReversed: raw.keywords_reversed.map(cleanPhrase),
    loveUpright: cleanPhrase(raw.love),
    loveReversed: cleanPhrase(raw.love_reversed),
    careerUpright: cleanPhrase(raw.career),
    careerReversed: cleanPhrase(raw.career_reversed),
    spiritualUpright: cleanPhrase(raw.spiritual),
    spiritualReversed: cleanPhrase(raw.spiritual_reversed),
    moodUpright: cleanPhrase(raw.mood),
    moodReversed: cleanPhrase(raw.mood_reversed),
  };

  return { card, translation };
}
