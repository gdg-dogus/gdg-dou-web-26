import { useTranslations } from "next-intl";
import { Shape, type ShapeKind } from "@/components/shapes";
import { categoryStyles } from "@/features/events/category";
import type { EventCategory } from "@/features/events/schema";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const kinds = [
  { category: "workshop", shape: "clover" },
  { category: "tech_talk", shape: "cookie" },
  { category: "summit", shape: "flower" },
  { category: "trip", shape: "square" },
] as const satisfies readonly { category: EventCategory; shape: ShapeKind }[];

export type CategoryCounts = Partial<Record<EventCategory, number>>;

/** Dört etkinlik türü: kategori renginde kart, köşesinden taşan şekli üzerine gelince döner. */
export function WhatWeDo({ counts }: { counts: CategoryCounts }) {
  const t = useTranslations("home.what");
  const tc = useTranslations("common.categories");

  return (
    <section aria-labelledby="what-title" className="mt-32">
      <SectionHeading id="what-title" title={t("title")} body={t("body")} />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kinds.map(({ category, shape }) => {
          const style = categoryStyles[category];
          const Icon = style.icon;
          return (
            <li key={category}>
              <Link
                href="/events"
                className={cn(
                  "group relative isolate block h-full overflow-hidden rounded-4xl p-6 pb-32 outline-none focus-visible:ring-4 focus-visible:ring-ring lg:pb-44",
                  style.soft,
                )}
              >
                <h3 className="text-[1.75rem] leading-tight">{tc(category)}</h3>
                <p className="mt-1 font-medium text-sm">
                  {t("count", { count: counts[category] ?? 0 })}
                </p>
                <p className="mt-4 text-muted-foreground">{t(`items.${category}`)}</p>
                <div className="absolute -right-6 -bottom-8 -z-10 size-36 lg:size-44">
                  <Shape
                    kind={shape}
                    className={cn(
                      "size-full transition-transform duration-700 ease-[cubic-bezier(.2,.9,.3,1.5)] group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transition-none",
                      style.shape,
                    )}
                  />
                  <Icon aria-hidden className={cn("absolute inset-0 m-auto size-12", style.on)} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
