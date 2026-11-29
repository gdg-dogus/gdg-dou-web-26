import { useTranslations } from "next-intl";
import { ShapeCluster } from "@/components/shapes";

export function OffersHero() {
  const t = useTranslations("offers");

  return (
    <header className="grid items-center gap-8 pt-10 pb-12 sm:pt-16 md:grid-cols-[1fr_minmax(0,20rem)] md:gap-12">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-g-blue/30 bg-g-blue/10 px-3 py-1.5 font-medium text-g-blue text-sm">
          <span aria-hidden className="size-2 rounded-full bg-g-green" />
          {t("eyebrow")}
        </p>
        <h1 className="text-display">{t("title")}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("intro")}</p>
      </div>
      <ShapeCluster className="mx-auto w-48 max-md:order-first sm:w-56 md:w-full" />
    </header>
  );
}
