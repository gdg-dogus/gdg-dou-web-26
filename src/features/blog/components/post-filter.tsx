"use client";

import { useTranslations } from "next-intl";
import { Fragment, type ReactNode, useState } from "react";
import { FilterChip } from "@/components/filter-chip";
import { cn } from "@/lib/utils";
import { blogCategoryStyles } from "../category";
import type { BlogCategory } from "../schema";

// schema.ts zod içerdiği için tarayıcıya gönderilmez; sıra kategori stillerinden alınır.
const categoryOrder = Object.keys(blogCategoryStyles) as BlogCategory[];

/**
 * "Diğer yazılar" başlığı, kategori filtresi ve liste. Satırlar sunucuda çizilip `node` olarak
 * gelir; burada sadece seçili kategoriye göre süzülür. Tek kategori varsa filtre gösterilmez.
 */
export function PostFilter({
  items,
}: {
  items: { slug: string; category: BlogCategory; node: ReactNode }[];
}) {
  const t = useTranslations("blog");
  const [category, setCategory] = useState<BlogCategory | null>(null);
  const used = categoryOrder.filter((c) => items.some((i) => i.category === c));
  const shown = category ? items.filter((i) => i.category === category) : items;

  return (
    <section aria-labelledby="all-posts" className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <h2 id="all-posts" className="text-headline">
          {t("more")}
        </h2>
        {used.length > 1 ? (
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">{t("filterLabel")}</legend>
            <FilterChip active={category === null} onClick={() => setCategory(null)}>
              {t("allCategories")}
            </FilterChip>
            {used.map((c) => {
              const style = blogCategoryStyles[c];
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
      </div>
      <p className="sr-only" aria-live="polite">
        {t("resultCount", { count: shown.length })}
      </p>
      <ul className="mt-8 border-b">
        {shown.map((item) => (
          <Fragment key={item.slug}>{item.node}</Fragment>
        ))}
      </ul>
    </section>
  );
}
