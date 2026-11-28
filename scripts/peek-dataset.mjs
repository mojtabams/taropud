// Usage: node scripts/peek-dataset.mjs data/tarotoo/cards.json
import { readFileSync } from "node:fs";

const raw = JSON.parse(readFileSync(process.argv[2], "utf8"));
const cards = Array.isArray(raw) ? raw : (raw.cards ?? Object.values(raw));

// Every different value a field takes (to decide between enum and plain text)
function distinct(field) {
  return [...new Set(cards.map((card) => card[field]))].sort();
}
for (const field of [
  "element",
  "planet",
  "zodiac",
  "yes_no",
  "yes_no_reversed",
]) {
  console.log(`${field}:`, distinct(field));
}

console.log(
  "ids are 0..77 in order:",
  cards.every((card, index) => card.id === index),
);
console.log(
  "cards without planet:",
  cards.filter((card) => !card.planet).map((card) => card.name),
);

// "id:number" pairs per group, to learn what number_numerology means for court cards
const groups = ["major", "wands", "cups", "swords", "pentacles"];
for (const group of groups) {
  const inGroup = cards.filter(
    (card) => (card.arcana === "major" ? "major" : card.suit) === group,
  );
  console.log(
    group,
    inGroup.map((card) => `${card.id}:${card.number_numerology}`).join(" "),
  );
}
console.log(
  "wands names:",
  cards.filter((card) => card.suit === "wands").map((card) => card.name),
);

// Is "meaning" just the keywords again? (true for The Fool)
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[.\s]+$/g, "")
    .trim();
}
const sameAsKeywords = cards.filter(
  (card) =>
    normalize(card.meaning_upright) ===
    card.keywords_upright.join(", ").toLowerCase(),
).length;
console.log(
  "meaning_upright is only the keywords in",
  sameAsKeywords,
  "of",
  cards.length,
  "cards",
);

// Average text length per field (a rough sense of how rich the texts are)
for (const field of [
  "meaning_upright",
  "love",
  "career",
  "mood",
  "spiritual",
]) {
  const total = cards.reduce(
    (sum, card) => sum + String(card[field]).length,
    0,
  );
  console.log(`average length of ${field}:`, Math.round(total / cards.length));
}

// One minor card in full
console.log(
  "first minor card:",
  JSON.stringify(
    cards.find((card) => card.arcana === "minor"),
    null,
    2,
  ),
);
