import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { OffersBrowser } from "@/features/offers/components/offers-browser";
import { OffersDiscovery } from "@/features/offers/components/offers-discovery";
import { OffersHero } from "@/features/offers/components/offers-hero";
import { getOffers } from "@/features/offers/data";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "offers.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function OffersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const offers = getOffers().map((offer) => ({
    id: offer.id,
    name: offer.name,
    category: offer.category,
    url: offer.url,
    logo: offer.logo,
    logoDark: offer.logoDark,
    summary: localize(offer.summary, locale),
    description: localize(offer.description, locale),
    steps: localize(offer.steps, locale),
    tags: offer.tags ? localize(offer.tags, locale) : [],
  }));

  return (
    <>
      <OffersHero />
      <OffersBrowser offers={offers} locale={locale} />
      <OffersDiscovery />
    </>
  );
}
