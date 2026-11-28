import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import { listCards } from "../../../services/card/index";
import Image from "next/image";

// The order of the groups on the page
const GROUPS = ["major", "wands", "cups", "swords", "pentacles"] as const;

export default async function CardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Cards");
  const cards = await listCards(locale);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">{t("title")}</h1>

      {GROUPS.map((group) => {
        const inGroup = cards.filter((card) =>
          group === "major" ? card.arcana === "major" : card.suit === group,
        );

        return (
          <section key={group} className="mt-8">
            <h2 className="text-xl font-semibold">{t(`groups.${group}`)}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {inGroup.map((card) => (
                <li key={card.slug}>
                  <Link
                    href={`/cards/${card.slug}`}
                    className="block text-center hover:text-purple-600"
                  >
                    <Image
                      src={`/cards/${card.slug}.jpg`}
                      alt={card.name}
                      width={150}
                      height={258}
                      className="mx-auto h-auto w-full `max-w-[150px]` rounded shadow"
                    />
                    <span className="mt-2 block text-sm">
                      {/* the tarot number is only meaningful for the Major Arcana */}
                      {card.arcana === "major" && (
                        <span className="me-1 text-neutral-500">
                          {card.number}
                        </span>
                      )}
                      {card.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
