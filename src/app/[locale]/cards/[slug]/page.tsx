import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import { getCardBySlug } from "../../../../services/card";
import { ASPECT_KEYS } from "../../../../services/card/types";

export default async function CardPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const card = await getCardBySlug(slug, locale);
  if (!card) notFound(); // unknown slug shows the 404 page

  const t = await getTranslations("Cards");
  // Joins a list the way each language writes it: "Aries, Leo and Sagittarius"
  const list = new Intl.ListFormat(locale, { type: "conjunction" });

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link href="/cards" className="text-sm text-purple-600">
        {t("back")}
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{card.name}</h1>

      {card.isFallback && (
        <p className="mt-3 rounded bg-amber-100 p-2 text-sm text-amber-900">
          {t("fallbackNotice")}
        </p>
      )}

      {/* Image next to the language-independent facts (stacked on small screens) */}
      <div className="mt-6 flex flex-col gap-6 sm:flex-row">
        <Image
          src={`/cards/${card.slug}.jpg`}
          alt={card.name}
          width={240}
          height={414}
          priority
          className="h-auto w-60 shrink-0 rounded shadow"
        />

        <dl className="grid grid-cols-[max-content_1fr] content-start gap-x-6 gap-y-2">
          <dt className="font-semibold">{t("facts.element")}</dt>
          <dd>{t(`elements.${card.element}`)}</dd>

          {card.planet && (
            <>
              <dt className="font-semibold">{t("facts.planet")}</dt>
              <dd>{t(`planets.${card.planet}`)}</dd>
            </>
          )}

          <dt className="font-semibold">{t("facts.zodiac")}</dt>
          <dd>
            {list.format(card.zodiacSigns.map((sign) => t(`zodiac.${sign}`)))}
          </dd>

          <dt className="font-semibold">{t("facts.yesNoUpright")}</dt>
          <dd>{t(`answers.${card.yesNo}`)}</dd>

          <dt className="font-semibold">{t("facts.yesNoReversed")}</dt>
          <dd>{t(`answers.${card.yesNoReversed}`)}</dd>
        </dl>
      </div>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold">{t("sections.upright")}</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {card.keywordsUpright.map((word) => (
              <li
                key={word}
                className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-900"
              >
                {word}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold">{t("sections.reversed")}</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {card.keywordsReversed.map((word) => (
              <li
                key={word}
                className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800"
              >
                {word}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {ASPECT_KEYS.map((key) => (
        <section key={key} className="mt-8">
          <h2 className="text-xl font-semibold">{t(`aspects.${key}`)}</h2>
          <p className="mt-2">
            <span className="font-medium">{t("sections.upright")}: </span>
            {card.aspects[key].upright ?? "-"}
          </p>
          <p className="mt-1">
            <span className="font-medium">{t("sections.reversed")}: </span>
            {card.aspects[key].reversed ?? "-"}
          </p>
        </section>
      ))}
    </main>
  );
}
