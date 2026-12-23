import { ChevronDown, ExternalLink, Info } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { OfferView } from "@/features/offers/data";
import { asset, cn } from "@/lib/utils";
import { offerCategoryStyles } from "../category";

/**
 * Logolar 144×44'lük alana kendi oranlarıyla sığar ve sola yaslanır; geniş logolar (ör. Azure)
 * yatayda uzar. width/height bu alanla aynı olmalı, yoksa next/image boyut uyarısı verir.
 */
const logo = { width: 144, height: 44, className: "h-11 w-36 min-w-0 object-contain object-left" };

export function OfferCard({ offer }: { offer: OfferView }) {
  const t = useTranslations("offers");
  const style = offerCategoryStyles[offer.category];
  const Icon = style.icon;

  return (
    <article className="flex min-w-0 flex-col rounded-3xl border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        {/* Logo süs amaçlı: teklifin adı hemen altındaki başlıkta okunuyor. */}
        <Image
          src={asset(offer.logo)}
          alt=""
          width={logo.width}
          height={logo.height}
          className={cn(logo.className, offer.logoDark && "dark:hidden")}
        />
        {offer.logoDark ? (
          <Image
            src={asset(offer.logoDark)}
            alt=""
            width={logo.width}
            height={logo.height}
            className={cn(logo.className, "hidden dark:block")}
          />
        ) : null}
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-medium text-xs",
            style.soft,
          )}
        >
          <Icon aria-hidden className={cn("size-3.5", style.text)} />
          {t(`categories.${offer.category}`)}
        </span>
      </div>
      <h3 className="mt-5 font-semibold text-xl">{offer.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{offer.summary}</p>
      {offer.note ? (
        <p className="mt-3 flex gap-2 rounded-2xl bg-muted px-3 py-2.5 text-xs leading-relaxed">
          <Info aria-hidden className="mt-px size-3.5 shrink-0 text-muted-foreground" />
          {offer.note}
        </p>
      ) : null}
      {/* mt-auto: aynı satırdaki kartlarda ayrıntılar ve buton, içerik uzunluğundan bağımsız
          olarak kartın dibinde aynı hizada durur. */}
      <div className="mt-auto pt-4">
        <details className="group border-t pt-3 text-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-1 font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            {t("details")}
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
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
      </div>
    </article>
  );
}
