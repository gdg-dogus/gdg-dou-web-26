import { useTranslations } from "next-intl";
import { ExternalAnchor } from "@/components/external-anchor";
import { Button } from "@/components/ui/button";
import type { ProjectView } from "../data";

/** Bilinen mağazaların adı; "itch.io sayfasını aç" gibi nereye gidildiğini söyleyen buton için. */
const stores: [RegExp, string][] = [
  [/(^|\.)itch\.io$/, "itch.io"],
  [/^play\.google\.com$/, "Google Play"],
  [/^apps\.apple\.com$/, "App Store"],
  [/^store\.steampowered\.com$/, "Steam"],
];

function storeName(url: string) {
  const { hostname } = new URL(url);
  return stores.find(([pattern]) => pattern.test(hostname))?.[1];
}

/**
 * Projenin platform ve araç satırı, özeti, geliştirenleri ve linkleri. `quiet` ana butonu çerçeveli
 * yapar; sayfada tek dolu buton öne çıkan projede kalır.
 */
export function ProjectInfo({ project, quiet }: { project: ProjectView; quiet?: boolean }) {
  const t = useTranslations("projects");
  const { page, source, video } = project.links;
  const store = page ? storeName(page) : undefined;
  const facts = [
    String(project.year),
    ...project.platforms.map((platform) => t(`platforms.${platform}`)),
    ...project.tools,
  ];

  return (
    <>
      <p className="mt-2 text-muted-foreground">{facts.join(", ")}</p>
      <p className="mt-4 max-w-prose">{project.summary}</p>
      <p className="mt-4 max-w-prose text-muted-foreground text-sm">
        {t("credits", { names: project.credits.join(", ") })}
      </p>

      {page || source || video ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {page ? (
            <Button asChild variant={quiet ? "outline" : "default"}>
              <ExternalAnchor href={page}>
                {store ? t("links.store", { store }) : t("links.page")}
              </ExternalAnchor>
            </Button>
          ) : null}
          {source ? (
            <Button asChild variant="outline">
              <ExternalAnchor href={source}>{t("links.source")}</ExternalAnchor>
            </Button>
          ) : null}
          {video ? (
            <Button asChild variant="outline">
              <ExternalAnchor href={video}>{t("links.video")}</ExternalAnchor>
            </Button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
