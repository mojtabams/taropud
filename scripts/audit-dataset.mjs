// Usage: node scripts/audit-dataset.mjs path/to/cards.json
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/audit-dataset.mjs <file.json>");
  process.exit(1);
}

// Accept [ ...cards ], { cards: [...] } or an object of cards
const raw = JSON.parse(readFileSync(file, "utf8"));
const cards = Array.isArray(raw) ? raw : (raw.cards ?? Object.values(raw));

console.log("cards:", cards.length, "(expected 78)");
console.log("first card:", JSON.stringify(cards[0], null, 2));

// A value counts as empty if missing, null, a blank string or an empty list
function isEmpty(value) {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

// For each field, report how many cards have no value
const fields = new Set(cards.flatMap((card) => Object.keys(card)));
for (const field of fields) {
  const missing = cards.filter((card) => isEmpty(card[field])).length;
  if (missing > 0) console.log(`field "${field}" is empty in ${missing} cards`);
}

// Count how many cards fall in each group of a field
function countBy(field) {
  const result = {};
  for (const card of cards) {
    const value = String(card[field]);
    result[value] = (result[value] ?? 0) + 1;
  }
  return result;
}
console.log("arcana:", countBy("arcana"));
console.log("suit:", countBy("suit"));

// Duplicate names would break our unique slugs
const names = cards.map((card) => card.name ?? card.card_name);
const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
console.log("duplicate names:", duplicates.length ? duplicates : "none");
