import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function OffersDiscovery() {
  const t = useTranslations("offers");

  return (
    <aside
      aria-labelledby="offers-discovery-title"
      className="relative mb-12 overflow-hidden rounded-4xl border border-white/15 p-6 sm:p-9"
      style={{ background: "linear-gradient(115deg,#101827 0%,#0b1018 52%,#111510 100%)" }}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: "linear-gradient(90deg,#ea4335 0 25%,#4285f4 25% 50%,#34a853 50% 75%,#fbbc04 75% 100%)" }} />
      <p className="font-medium text-[#4285f4] text-sm">{t("discovery.eyebrow")}</p>
      <div className="mt-2 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 id="offers-discovery-title" className="text-headline bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#4285f4 0 25%,#34a853 25% 50%,#fbbc04 50% 75%,#ea4335 75% 100%)" }}>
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
