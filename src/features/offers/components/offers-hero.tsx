import { useTranslations } from "next-intl";
import type { OfferView } from "../data";
import { OfferLogos } from "./offer-logos";

/** Teklifler sayfasının başlığı; ölçüler etkinlikler sayfasının başlığıyla aynı. */
export function OffersHero({
  offers,
  categoryCount,
}: {
  offers: OfferView[];
  categoryCount: number;
}) {
  const t = useTranslations("offers");

  return (
    <header className="grid items-center gap-8 pt-10 pb-14 sm:pt-16 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-12">
      <div>
        <h1 className="text-display">{t("title")}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("intro")}</p>
        <p className="mt-8 font-medium text-sm">
          {t("summary", { offers: offers.length, categories: categoryCount })}
        </p>
      </div>
      <OfferLogos offers={offers} className="w-full max-md:hidden" />
    </header>
  );
}
