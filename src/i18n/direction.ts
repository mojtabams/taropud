// Languages written right to left. Add new RTL locales here.
const RTL_LOCALES = ["fa", "ar", "he"];

export function getDirection(locale: string): "rtl" | "ltr" {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}
