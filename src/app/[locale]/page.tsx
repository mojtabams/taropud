import { Link } from "../../i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Home");

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      {/* border-s / ps are "logical": the bar sits on the reading-start side in any language */}
      <Link
        href="/cards"
        className="mt-6 inline-block text-purple-600 underline"
      >
        {t("cardsLink")}
      </Link>
      <p className="mt-4 border-s-4 border-purple-500 ps-4 text-lg">
        {t("tagline")}
      </p>
    </main>
  );
}
