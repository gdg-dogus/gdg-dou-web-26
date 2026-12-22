import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { OffersBrowser } from "@/features/offers/components/offers-browser";
import { OffersDiscovery } from "@/features/offers/components/offers-discovery";
import { OffersHero } from "@/features/offers/components/offers-hero";
import { getOffers, toOfferView } from "@/features/offers/data";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "offers.meta" });
  return pageMetadata({
    locale,
    path: "/offers",
    title: t("title"),
    description: t("description"),
  });
}

export default async function OffersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const offers = getOffers().map((o) => toOfferView(o, locale));

  return (
    <>
      <OffersHero
        offerCount={offers.length}
        categoryCount={new Set(offers.map((o) => o.category)).size}
      />
      <OffersBrowser offers={offers} locale={locale} />
      <OffersDiscovery />
    </>
  );
}
