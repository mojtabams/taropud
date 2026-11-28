import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fa"], // add new languages here
  defaultLocale: "en",
});
