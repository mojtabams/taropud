# Data sources

## Tarotoo tarot dataset

- Content: 78 Rider-Waite-Smith card entries (keywords, meanings, element, planet, zodiac, yes/no)
- Source: https://github.com/Tarotoo-com/tarotoo-tarot-dataset (`data/cards.json`)
- License: MIT, see `data/tarotoo/LICENSE`. Attribution to Tarotoo (tarotoo.com) is appreciated.
- Local copy: `data/tarotoo/cards.json`, downloaded on 2026-11-28
- Note: the texts are keyword-level. Narrative interpretation is written by us later.

## Card images

- Content: Rider-Waite-Smith deck, first published 1909 (artist: Pamela Colman Smith), "Pam-A" scans
- Source: Wikimedia Commons, one file per card
- License: marked "Public domain" on every file page. The 1909 deck was published before 1929, so it is public domain in the United States.
- Per-file record: `docs/image-sources.json` (Commons page, license, original size)
- Local copies: `public/cards/<slug>.jpg`, downloaded at 600 px width by `scripts/fetch-card-images.ts`
