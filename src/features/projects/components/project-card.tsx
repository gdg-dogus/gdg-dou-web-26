import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { asset, cn } from "@/lib/utils";
import type { ProjectView } from "../data";

/** Projeler sayfasındaki tek proje kartı: kapak görseli, özet, etiketler ve bağlantılar. */
export function ProjectCard({
  project,
  hoverBorderClass,
}: {
  project: ProjectView;
  hoverBorderClass: string;
}) {
  const t = useTranslations("projects");
  const tp = useTranslations("projects.platforms");

  const externalLinks = [
    project.links.page ? { href: project.links.page, label: t("links.page") } : null,
    project.links.source ? { href: project.links.source, label: t("links.source") } : null,
    project.links.video ? { href: project.links.video, label: t("links.video") } : null,
  ].filter((item): item is { href: string; label: string } => item !== null);

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-all duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        hoverBorderClass,
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={asset(project.cover)}
          alt={t("coverAlt", { title: project.title })}
          fill
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-medium text-muted-foreground text-xs tabular-nums">{project.year}</p>
        <h3 className="mt-1.5 font-medium text-xl leading-snug">{project.title}</h3>
        <p className="mt-2.5 text-muted-foreground text-sm leading-relaxed">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.platforms.map((platform) => (
            <Badge key={platform} variant="secondary">
              {tp(platform)}
            </Badge>
          ))}
          {project.tools.map((tool) => (
            <Badge key={tool} variant="outline">
              {tool}
            </Badge>
          ))}
        </div>

        {project.credits.length > 0 ? (
          <p className="mt-4 text-muted-foreground text-xs">
            <span className="font-medium text-foreground/80">{t("details.credits")}:</span>{" "}
            {project.credits.join(", ")}
          </p>
        ) : null}

        {externalLinks.length > 0 ? (
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-4 border-t pt-4">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-primary text-xs hover:underline hover:underline-offset-4"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
