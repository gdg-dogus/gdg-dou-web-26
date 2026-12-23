import type { Locale } from "@/i18n/routing";
import { readJsonDir } from "@/lib/content";
import { localize } from "@/lib/localized";
import { type Offer, type OfferCategory, offerSchema } from "./schema";

/** Bileşenlere gönderilen, tek dile çevrilmiş sade teklif nesnesi. */
export type OfferView = {
  id: string;
  name: string;
  category: OfferCategory;
  url: string;
  logo: string;
  logoDark?: string;
  summary: string;
  description: string;
  note?: string;
  steps: string[];
  tags: string[];
};

export function getOffers() {
  return readJsonDir("offers", offerSchema, "id").sort((a, b) => a.order - b.order);
}

export function toOfferView(o: Offer, locale: Locale): OfferView {
  return {
    id: o.id,
    name: o.name,
    category: o.category,
    url: o.url,
    logo: o.logo,
    logoDark: o.logoDark,
    summary: localize(o.summary, locale),
    description: localize(o.description, locale),
    note: o.note ? localize(o.note, locale) : undefined,
    steps: localize(o.steps, locale),
    tags: o.tags ? localize(o.tags, locale) : [],
  };
}
