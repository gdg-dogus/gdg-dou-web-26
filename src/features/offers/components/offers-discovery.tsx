import { useTranslations } from "next-intl";
import { ExternalAnchor } from "@/components/external-anchor";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

/** Teklif listesinin altındaki "Listede olmayan bir fırsat mı biliyorsun?" kartı. */
export function OffersDiscovery() {
  const t = useTranslations("offers.discovery");

  return (
    <aside
      aria-labelledby="offers-discovery-title"
      className="mb-12 rounded-4xl border bg-g-yellow/10 p-6 sm:p-9"
    >
      <p className="font-medium text-g-blue-ink text-sm">{t("eyebrow")}</p>
      <div className="mt-2 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 id="offers-discovery-title" className="text-headline">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t("description")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <ExternalAnchor href={siteConfig.socials.whatsapp}>{t("whatsapp")}</ExternalAnchor>
          </Button>
          <Button asChild variant="outline">
            <Link href="/events">{t("events")}</Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
