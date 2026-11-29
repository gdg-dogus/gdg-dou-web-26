"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { FilterChip } from "@/components/filter-chip";
import { Button } from "@/components/ui/button";
import type { OfferView } from "@/features/offers/data";
import { type OfferCategory, offerCategories } from "@/features/offers/schema";
import type { Locale } from "@/i18n/routing";
import { OfferCard } from "./offer-card";

export function OffersBrowser({ offers, locale }: { offers: OfferView[]; locale: Locale }) {
  const t = useTranslations("offers");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<OfferCategory | null>(null);

  // Sadece en az bir teklifi olan kategoriler filtrede görünür.
  const usedCategories = offerCategories.filter((c) => offers.some((o) => o.category === c));

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(locale);
    return offers.filter((offer) => {
      if (category && offer.category !== category) return false;
      if (!term) return true;
      const searchable = [
        offer.name,
        t(`categories.${offer.category}`),
        offer.summary,
        offer.description,
        ...offer.tags,
      ]
        .join(" ")
        .toLocaleLowerCase(locale);
      return searchable.includes(term);
    });
  }, [category, locale, offers, query, t]);

  return (
    <section id="offers" aria-labelledby="offers-list-title" className="pb-12">
      <h2 id="offers-list-title" className="sr-only">
        {t("listTitle")}
      </h2>
      <div className="rounded-3xl border bg-card p-3 sm:p-4">
        <label className="flex h-11 items-center gap-3 rounded-2xl border bg-background px-3.5 focus-within:ring-2 focus-within:ring-ring">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <input
            aria-label={t("searchLabel")}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
          />
        </label>
        {usedCategories.length > 1 ? (
          <fieldset className="mt-3 flex w-full min-w-0 flex-wrap gap-2 border-0 p-0">
            <legend className="sr-only">{t("filterLabel")}</legend>
            <FilterChip active={category === null} onClick={() => setCategory(null)}>
              {t("allCategories")}
            </FilterChip>
            {usedCategories.map((c) => (
              <FilterChip
                key={c}
                active={category === c}
                onClick={() => setCategory(category === c ? null : c)}
              >
                {t(`categories.${c}`)}
              </FilterChip>
            ))}
          </fieldset>
        ) : null}
      </div>
      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {t("resultCount", { count: filtered.length })}
      </p>
      {filtered.length > 0 ? (
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((offer) => (
            <OfferCard key={offer.id} offer={offer} index={offers.indexOf(offer)} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-3xl border border-dashed p-8 text-center">
          <p className="font-medium">{t("empty.title")}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t("empty.description")}</p>
          <Button
            className="mt-4"
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
          >
            {t("empty.clear")}
          </Button>
        </div>
      )}
    </section>
  );
}
