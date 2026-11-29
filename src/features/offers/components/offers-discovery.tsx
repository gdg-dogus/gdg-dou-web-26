import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function OffersDiscovery() {
  const t = useTranslations("offers");

  return (
    <aside
      aria-labelledby="offers-discovery-title"
      className="mb-12 rounded-4xl border bg-g-yellow/10 p-6 sm:p-9"
    >
      <p className="font-medium text-g-blue text-sm">{t("discovery.eyebrow")}</p>
      <div className="mt-2 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 id="offers-discovery-title" className="text-headline">
            {t("discovery.title")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t("discovery.description")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/events">{t("discovery.events")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">{t("discovery.projects")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/blog">{t("discovery.blog")}</Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
