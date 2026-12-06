import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ShapeCluster } from "@/components/shapes";
import { Button } from "@/components/ui/button";

/** Projeler sayfasının açılış alanı: başlık, çağrı butonu ve Material şekilleri. */
export function ProjectsHero() {
  const t = useTranslations("projects.hero");

  return (
    <header className="grid items-center gap-8 pt-10 pb-14 sm:pt-16 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-12">
      <div>
        <div className="inline-flex items-center gap-2.5 rounded-full border bg-card px-4 py-1.5 font-medium text-xs text-foreground">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-g-green opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-g-green" />
          </span>
          {t("badge")}
        </div>

        <h1 className="mt-6 text-display">
          {t("titleLine1")}
          <br />
          {t("titleLine2")}
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("description")}</p>

        <div className="mt-8">
          <Button asChild size="lg" className="group">
            <a href="#teams">
              {t("cta")}
              <ArrowRight
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </Button>
        </div>
      </div>

      <ShapeCluster className="mx-auto w-56 max-md:order-first sm:w-64 md:w-full" />
    </header>
  );
}
