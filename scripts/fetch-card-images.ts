import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mapTarotooCard } from "../src/data/tarotoo.ts";

// Usage:
//   node scripts/fetch-card-images.ts --check   only look files up and report
//   node scripts/fetch-card-images.ts           look up, then download the free ones

const API = "https://commons.wikimedia.org/w/api.php";
// Wikimedia asks every script to say who it is
const USER_AGENT = "taropud/0.1 (https://github.com/mojtabams/taropud)";
const WIDTH = 600; // download width in pixels: small files, same size for every card
const CHECK_ONLY = process.argv.includes("--check");
const OUT_DIR = new URL("../public/cards/", import.meta.url);
const SOURCES_FILE = new URL("../docs/image-sources.json", import.meta.url);

// Candidate Commons file names, in the same order as the dataset ids (0 to 77).
// ASSUMPTION: the names follow the usual Commons pattern. The script reports
// every name that does not exist, so a wrong guess shows up immediately.
const MAJOR = [
  "00_Fool",
  "01_Magician",
  "02_High_Priestess",
  "03_Empress",
  "04_Emperor",
  "05_Hierophant",
  "06_Lovers",
  "07_Chariot",
  "08_Strength",
  "09_Hermit",
  "10_Wheel_of_Fortune",
  "11_Justice",
  "12_Hanged_Man",
  "13_Death",
  "14_Temperance",
  "15_Devil",
  "16_Tower",
  "17_Star",
  "18_Moon",
  "19_Sun",
  "20_Judgement",
  "21_World",
];

// Wands01.jpg ... Wands14.jpg (Ace ... King)
function numbered(prefix: string) {
  return Array.from(
    { length: 14 },
    (_, i) => `${prefix}${String(i + 1).padStart(2, "0")}.jpg`,
  );
}

const commonsNames = [
  ...MAJOR.map((name) => `RWS_Tarot_${name}.jpg`),
  ...numbered("Wands"),
  ...numbered("Cups"),
  ...numbered("Swords"),
  ...numbered("Pents"),
];

type ImageInfo = {
  url: string;
  thumburl?: string;
  descriptionurl: string;
  width: number;
  height: number;
  extmetadata?: Record<string, { value: string }>;
};
type Page = { title: string; imageinfo?: ImageInfo[] };
type ApiResponse = {
  query: {
    pages: Record<string, Page>;
    normalized?: { from: string; to: string }[];
    redirects?: { from: string; to: string }[];
  };
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Asks Commons about up to 20 files at once. Returns file name -> page (or undefined).
async function lookup(files: string[]) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    redirects: "1",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: String(WIDTH),
    titles: files.map((file) => `File:${file}`).join("|"),
  });
  const response = await fetch(`${API}?${params}`, {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!response.ok) throw new Error(`Commons API answered ${response.status}`);
  const data = (await response.json()) as ApiResponse;

  const byTitle = new Map(
    Object.values(data.query.pages).map((page) => [page.title, page]),
  );
  // Commons may rewrite a title (underscores to spaces) or follow a redirect
  const steps = [
    ...(data.query.normalized ?? []),
    ...(data.query.redirects ?? []),
  ];

  return new Map(
    files.map((file) => {
      let title = `File:${file}`;
      for (const step of steps) {
        if (step.from === title) title = step.to;
      }
      return [file, byTitle.get(title)] as const;
    }),
  );
}

async function main() {
  const raw: unknown[] = JSON.parse(
    readFileSync(
      new URL("../data/tarotoo/cards.json", import.meta.url),
      "utf8",
    ),
  );
  const cards = raw
    .map((item) => mapTarotooCard(item).card)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  if (cards.length !== commonsNames.length) {
    throw new Error(
      `Expected ${commonsNames.length} cards, dataset has ${cards.length}`,
    );
  }

  // 1. Ask Commons about every file
  const found = new Map<string, Page | undefined>();
  for (let i = 0; i < commonsNames.length; i += 20) {
    const part = await lookup(commonsNames.slice(i, i + 20));
    for (const [file, page] of part) found.set(file, page);
    await sleep(300); // be gentle with the server
  }

  // 2. Report one line per card: our slug next to the Commons file, so wrong pairs are easy to spot
  const ready = [];
  for (const [index, card] of cards.entries()) {
    const file = commonsNames[index]!;
    const info = found.get(file)?.imageinfo?.[0];
    if (!info) {
      console.log(`MISSING  ${card.slug}  <-  ${file}`);
      continue;
    }
    const license = info.extmetadata?.LicenseShortName?.value ?? "unknown";
    const copyrighted = info.extmetadata?.Copyrighted?.value ?? "unknown";
    const isFree = copyrighted === "False"; // Commons marks public domain files this way
    console.log(
      `${isFree ? "OK      " : "CHECK   "} ${card.slug}  <-  ${file}  ${info.width}x${info.height}  ${license}`,
    );
    if (isFree) {
      ready.push({
        slug: card.slug,
        file,
        page: info.descriptionurl,
        license,
        width: info.width,
        height: info.height,
        downloadUrl: info.thumburl ?? info.url,
      });
    }
  }
  console.log(`\n${ready.length} of ${cards.length} files are ready`);
  if (CHECK_ONLY) return;

  // 3. Download the free ones and record where each came from
  mkdirSync(OUT_DIR, { recursive: true });
  for (const item of ready) {
    const response = await fetch(item.downloadUrl, {
      headers: { "User-Agent": USER_AGENT },
    });
    if (!response.ok)
      throw new Error(`Download failed for ${item.file}: ${response.status}`);
    writeFileSync(
      new URL(`${item.slug}.jpg`, OUT_DIR),
      Buffer.from(await response.arrayBuffer()),
    );
    await sleep(300);
  }
  const record = ready.map(({ downloadUrl, ...rest }) => rest);
  writeFileSync(SOURCES_FILE, JSON.stringify(record, null, 2));
  console.log(
    `Saved ${ready.length} images to public/cards and wrote docs/image-sources.json`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
