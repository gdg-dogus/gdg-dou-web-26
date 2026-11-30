"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { FilterChip } from "@/components/filter-chip";
import { Button } from "@/components/ui/button";
import type { OfferView } from "@/features/offers/data";
import { type OfferCategory, offerCategories } from "@/features/offers/schema";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { offerCategoryStyles } from "../category";
import { OfferCard } from "./offer-card";

export function OffersBrowser({ offers, locale }: { offers: OfferView[]; locale: Locale }) {
  const t = useTranslations("offers");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<OfferCategory | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // "/" tuşu aramaya odaklar (bir alana yazı yazılmıyorsa).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
        offer.note ?? "",
        ...offer.tags,
      ]
        .join(" ")
        .toLocaleLowerCase(locale);
      return searchable.includes(term);
    });
  }, [category, locale, offers, query, t]);

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <section id="offers" aria-labelledby="offers-list-title" className="pb-12">
      <h2 id="offers-list-title" className="sr-only">
        {t("listTitle")}
      </h2>

      <div className="relative">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && query) {
              event.preventDefault();
              setQuery("");
            }
          }}
          aria-label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          className="h-14 w-full scroll-mt-24 rounded-full border bg-card pr-14 pl-13 text-base shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-muted-foreground/40 focus:border-g-blue focus:ring-4 focus:ring-g-blue/15 [&::-webkit-search-cancel-button]:appearance-none"
        />
        <div className="absolute top-1/2 right-3 -translate-y-1/2">
          {query ? (
            <button
              type="button"
              onClick={clearSearch}
              aria-label={t("clearSearch")}
              className="grid size-9 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <X aria-hidden className="size-4" />
            </button>
          ) : (
            <kbd
              aria-hidden
              className="mr-2 hidden h-6 min-w-6 place-items-center rounded-md border bg-muted px-1.5 font-medium font-sans text-muted-foreground text-xs sm:grid"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {usedCategories.length > 1 ? (
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">{t("filterLabel")}</legend>
            <FilterChip active={category === null} onClick={() => setCategory(null)}>
              {t("allCategories")}
            </FilterChip>
            {usedCategories.map((c) => {
              const style = offerCategoryStyles[c];
              const Icon = style.icon;
              return (
                <FilterChip
                  key={c}
                  active={category === c}
                  activeClassName={cn(style.soft, style.ring)}
                  onClick={() => setCategory(category === c ? null : c)}
                >
                  <Icon aria-hidden className={cn("size-4 shrink-0", style.text)} />
                  {t(`categories.${c}`)}
                </FilterChip>
              );
            })}
          </fieldset>
        ) : null}
        <p className="text-muted-foreground text-sm tabular-nums" aria-live="polite">
          {t("resultCount", { count: filtered.length })}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed p-8 text-center">
          <p className="font-medium">{t("empty.title")}</p>
          <p className="mt-2 text-muted-foreground text-sm">{t("empty.description")}</p>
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
