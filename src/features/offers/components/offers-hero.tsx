import { useTranslations } from "next-intl";
import { ShapeCluster } from "@/components/shapes";

/** Teklifler sayfasının başlığı; ölçüler etkinlikler sayfasının başlığıyla aynı. */
export function OffersHero({
  offerCount,
  categoryCount,
}: {
  offerCount: number;
  categoryCount: number;
}) {
  const t = useTranslations("offers");

  return (
    <header className="grid items-center gap-8 pt-10 pb-14 sm:pt-16 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-12">
      <div>
        <h1 className="text-display">{t("title")}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("intro")}</p>
        <p className="mt-8 font-medium text-sm">
          {t("summary", { offers: offerCount, categories: categoryCount })}
        </p>
      </div>
      <ShapeCluster className="mx-auto w-56 max-md:order-first sm:w-64 md:w-full" />
    </header>
  );
}
