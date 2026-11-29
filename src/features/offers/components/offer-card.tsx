import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { accents } from "@/components/accents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type OfferView = {
  id: string;
  name: string;
  category: "developer_tools" | "productivity" | "design" | "cloud" | "lifestyle";
  url: string;
  logo: string;
  logoDark?: string;
  summary: string;
  description: string;
  steps: string[];
  tags: string[];
};

const tones = [
  { wash: "bg-g-blue/10", border: "border-g-blue/30" },
  { wash: "bg-g-red/10", border: "border-g-red/30" },
  { wash: "bg-g-yellow/10", border: "border-g-yellow/40" },
  { wash: "bg-g-green/10", border: "border-g-green/30" },
] as const;

export function OfferCard({ offer, index }: { offer: OfferView; index: number }) {
  const t = useTranslations("offers");
  const accent = accents[index % accents.length];
  const tone = tones[index % tones.length];

  return (
    <article className="flex min-w-0 flex-col rounded-3xl border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`grid size-14 place-items-center rounded-2xl border ${tone.border} ${tone.wash}`}
        >
          {offer.logoDark ? (
            <>
              <Image
                src={offer.logo}
                alt={t("logoAlt", { name: offer.name })}
                width={36}
                height={36}
                unoptimized
                className="size-9 object-contain dark:hidden"
              />
              <Image
                src={offer.logoDark}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="hidden size-9 object-contain dark:block"
              />
            </>
          ) : (
            <Image
              src={offer.logo}
              alt={t("logoAlt", { name: offer.name })}
              width={36}
              height={36}
              unoptimized
              className="size-9 object-contain"
            />
          )}
        </div>
        <Badge variant="secondary" className="max-w-[60%] text-right">
          {t(`categories.${offer.category}`)}
        </Badge>
      </div>
      <h2 className={`mt-5 font-semibold text-xl ${accent.text}`}>{offer.name}</h2>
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
        <a href={offer.url} target="_blank" rel="noopener noreferrer">
          {t("claim")}
          <ExternalLink aria-hidden="true" />
        </a>
      </Button>
    </article>
  );
}
