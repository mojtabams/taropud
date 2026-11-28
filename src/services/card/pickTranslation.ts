export const FALLBACK_LOCALE = "en";

// Picks the translation for the requested language.
// If it does not exist, falls back to English and says so.
// Returns null when there is neither.
export function pickTranslation<T extends { locale: string }>(
  translations: readonly T[],
  locale: string,
): { translation: T; isFallback: boolean } | null {
  const exact = translations.find((item) => item.locale === locale);
  if (exact) return { translation: exact, isFallback: false };

  const fallback = translations.find((item) => item.locale === FALLBACK_LOCALE);
  if (fallback) return { translation: fallback, isFallback: true };

  return null;
}
