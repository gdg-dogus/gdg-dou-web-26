import { CalendarPlus, ExternalLink } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ExternalAnchor } from "@/components/external-anchor";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";
import { googleCalendarUrl, icsDataUri } from "../calendar";
import { ONLINE_LOCATION } from "../community";
import type { EventItem } from "../data";
import { EventMap } from "./event-map";

/**
 * Detay sayfasının yan sütunu: harita, takvime ekle ve GDG Community linki. Tarih, saat ve kategori
 * sayfanın üstünde yazdığı için burada tekrar edilmez.
 */
export function EventInfoCard({ event }: { event: EventItem }) {
  const t = useTranslations("events.detail");
  const locale = useLocale() as Locale;
  const online = event.location.tr === ONLINE_LOCATION;
  const location = localize(event.location, locale);

  return (
    <div className="space-y-8">
      {online ? null : (
        <section aria-labelledby="location-title">
          <h2 id="location-title" className="font-medium text-2xl">
            {t("location")}
          </h2>
          <p className="mt-2 mb-5 text-muted-foreground">{location}</p>
          <EventMap query={event.location.tr} label={location} />
        </section>
      )}

      {event.status === "upcoming" ? (
        <div>
          <p className="flex items-center gap-2 font-medium text-sm">
            <CalendarPlus className="size-4 text-muted-foreground" aria-hidden />
            {t("calendar.label")}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm">
              <ExternalAnchor href={googleCalendarUrl(event, locale)}>
                {t("calendar.google")}
              </ExternalAnchor>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={icsDataUri(event, locale)} download={`${event.slug}.ics`}>
                {t("calendar.ics")}
              </a>
            </Button>
          </div>
        </div>
      ) : null}

      {event.communityUrl ? (
        <ExternalAnchor
          href={event.communityUrl}
          className="inline-flex items-center gap-1.5 text-primary text-sm underline-offset-4 hover:underline"
        >
          {t("communityPage")}
          <ExternalLink className="size-3.5" aria-hidden />
        </ExternalAnchor>
      ) : null}
    </div>
  );
}
