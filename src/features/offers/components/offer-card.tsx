import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OfferView } from "@/features/offers/data";
import { asset, cn } from "@/lib/utils";

/** Logo kutusunun sırayla dönen renkleri; başlık okunaklı kalsın diye renk sadece burada. */
const tones = [
  { wash: "bg-g-blue/10", border: "border-g-blue/30" },
  { wash: "bg-g-red/10", border: "border-g-red/30" },
  { wash: "bg-g-yellow/10", border: "border-g-yellow/40" },
  { wash: "bg-g-green/10", border: "border-g-green/30" },
] as const;

export function OfferCard({ offer, index }: { offer: OfferView; index: number }) {
  const t = useTranslations("offers");
  const tone = tones[index % tones.length];

  return (
    <article className="flex min-w-0 flex-col rounded-3xl border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        {/* Logo süs amaçlı: teklifin adı hemen altındaki başlıkta okunuyor. */}
        <div
          className={cn(
            "grid size-14 place-items-center rounded-2xl border",
            tone.border,
            tone.wash,
          )}
        >
          <Image
            src={asset(offer.logo)}
            alt=""
            width={36}
            height={36}
            className={cn("size-9 object-contain", offer.logoDark && "dark:hidden")}
          />
          {offer.logoDark ? (
            <Image
              src={asset(offer.logoDark)}
              alt=""
              width={36}
              height={36}
              className="hidden size-9 object-contain dark:block"
            />
          ) : null}
        </div>
        <Badge variant="secondary" className="max-w-[60%] text-right">
          {t(`categories.${offer.category}`)}
        </Badge>
      </div>
      <h3 className="mt-5 font-semibold text-xl">{offer.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{offer.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {offer.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="font-normal text-muted-foreground">
            {tag}
          </Badge>
        ))}
      </div>
      <details className="group mt-4 border-t pt-3 text-sm">
        <summary className="cursor-pointer font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {t("details")}
        </summary>
        <p className="mt-3 leading-relaxed text-muted-foreground">{offer.description}</p>
        <ol className="mt-3 list-inside list-decimal space-y-2 text-muted-foreground">
          {offer.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </details>
      <Button asChild variant="outline" className="mt-5 w-full">
        <a
          href={offer.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("claimLabel", { name: offer.name })}
        >
          {t("claim")}
          <ExternalLink aria-hidden="true" />
        </a>
      </Button>
    </article>
  );
}
