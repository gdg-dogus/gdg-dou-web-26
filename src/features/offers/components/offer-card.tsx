import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OfferCategory } from "@/features/offers/schema";

export type OfferView = {
  id: string;
  name: string;
  category: OfferCategory;
  url: string;
  logo: string;
  logoDark?: string;
  summary: string;
  description: string;
  note?: string;
  steps: string[];
  tags: string[];
};

const tones = ["#fbbc04", "#ff8a32", "#ea4335", "#34a853", "#22b8a7", "#4285f4"] as const;

export function OfferCard({ offer, index }: { offer: OfferView; index: number }) {
  const t = useTranslations("offers");
  const tone = tones[index % tones.length];

  return (
    <article className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-3xl border p-6 transition duration-200 hover:-translate-y-1" style={{ borderColor: `${tone}75`, background: `linear-gradient(120deg, ${tone}25 0%, #111521 45%, #11131b 78%, ${tone}1c 100%)`, boxShadow: `0 12px 32px #0006, 0 0 18px ${tone}22` }}>
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-0 size-52 rounded-full opacity-30 blur-3xl group-hover:opacity-50" style={{ backgroundColor: `${tone}aa` }} />
      <div className="relative z-10 flex min-h-16 items-center justify-center">
        <div className="grid size-14 place-items-center rounded-2xl border bg-white/90 shadow-lg dark:bg-neutral-100" style={{ borderColor: `${tone}80` }}>
          {offer.logo.startsWith("inline:") ? (
            <span className="text-xl font-black" style={{ color: tone }}>{offer.id.startsWith("google-") ? "G" : offer.id.startsWith("unity") ? "U" : offer.id.startsWith("office") ? "▦" : offer.id.startsWith("autodesk") ? "A" : "aws"}</span>
          ) : offer.logoDark ? (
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
      </div>
      <Badge variant="secondary" className="absolute right-5 top-5 z-10 max-w-[52%] truncate text-[10px]" style={{ borderColor: `${tone}65`, color: tone, backgroundColor: `${tone}18` }}>{t(`categories.${offer.category}`)}</Badge>
      <h2 className="relative z-10 mt-5 text-center text-xl font-bold" style={{ color: tone }}>{offer.name}</h2>
      <p className="relative z-10 mt-2 text-center text-sm leading-relaxed text-muted-foreground">{offer.summary}</p>
      {offer.note ? <p className="relative z-10 mt-3 rounded-r-lg border-l-2 px-3 py-2 text-xs leading-relaxed text-foreground/85" style={{ borderColor: tone, backgroundColor: `${tone}13` }}>{offer.note}</p> : null}
      <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-2">
        {offer.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="font-normal text-muted-foreground">
            {tag}
          </Badge>
        ))}
      </div>
      <details className="relative z-10 mt-4 border-t border-white/10 pt-3 text-sm">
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
