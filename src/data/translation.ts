import { z } from "zod";

// The texts of one card in one language: the same fields as a CardTranslation row
// (without ids). A language file is an object keyed by card slug.
export const cardTextSchema = z.object({
  name: z.string().min(1),
  keywordsUpright: z.array(z.string().min(1)).min(1),
  keywordsReversed: z.array(z.string().min(1)).min(1),
  loveUpright: z.string().min(1),
  loveReversed: z.string().min(1),
  careerUpright: z.string().min(1),
  careerReversed: z.string().min(1),
  spiritualUpright: z.string().min(1),
  spiritualReversed: z.string().min(1),
  moodUpright: z.string().min(1),
  moodReversed: z.string().min(1),
});

export const translationFileSchema = z.record(z.string(), cardTextSchema);
