import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // The locale comes from the [locale] segment of the URL.
  const requested = await requestLocale;

  // Unknown or missing locale falls back to the default one.
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    // messages/ lives in the project root, two levels above this file
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
