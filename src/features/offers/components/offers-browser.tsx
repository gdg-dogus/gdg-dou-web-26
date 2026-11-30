"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { offerCategories, type OfferCategory } from "@/features/offers/schema";
import type { Locale } from "@/i18n/routing";
import { OfferCard, type OfferView } from "./offer-card";

export function OffersBrowser({ offers, locale }: { offers: OfferView[]; locale: Locale }) {
  const t = useTranslations("offers");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(locale);
    return offers.filter((offer) => {
      const matchesCategory = category === "all" || offer.category === category;
      const searchable = [offer.name, offer.summary, offer.description, offer.note ?? "", ...offer.tags]
        .join(" ")
        .toLocaleLowerCase(locale);
      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [category, locale, offers, query]);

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
        <fieldset className="mt-3 flex w-full min-w-0 flex-wrap gap-2 border-0 p-0">
          <legend className="sr-only">{t("filterLabel")}</legend>
          <FilterButton category="all" active={category === "all"} onClick={() => setCategory("all")}>
            {t("allCategories")}
          </FilterButton>
          {offerCategories.map((item) => (
            <FilterButton key={item} category={item} active={category === item} onClick={() => setCategory(item)}>
              {t(`categories.${item}`)}
            </FilterButton>
          ))}
        </fieldset>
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
              setCategory("all");
            }}
          >
            {t("empty.clear")}
          </Button>
        </div>
      )}
    </section>
  );
}

function FilterButton({
  category,
  active,
  onClick,
  children,
}: {
  category: "all" | OfferCategory;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const tone = category === "developer_tools" ? "#4285f4"
    : category === "design" || category === "lifestyle" ? "#34a853"
    : category === "cloud" ? "#fbbc04"
    : category === "ai" ? "#4285f4"
    : "#ea4335";
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      className="rounded-full transition hover:-translate-y-0.5 hover:shadow-md"
      style={{ borderColor: `${tone}80`, color: active ? "#fff" : tone, backgroundColor: active ? tone : `${tone}18` }}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
