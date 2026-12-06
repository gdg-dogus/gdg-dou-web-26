import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { TeamProjectsSection } from "../data";
import { getTeamStyle } from "../team-styles";
import { ProjectCard } from "./project-card";

/** Tek bir ekibe ait başlık, proje sayacı ve 3 sütunlu proje kartı ızgarası. */
export function TeamProjectSection({
  section,
  index,
}: {
  section: TeamProjectsSection;
  index: number;
}) {
  const t = useTranslations("projects");
  const style = getTeamStyle(section.key, index);
  const Icon = style.icon;

  return (
    <section
      id={`team-${section.key}`}
      aria-labelledby={`team-heading-${section.key}`}
      className="scroll-mt-24 pt-14"
    >
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex size-13 shrink-0 items-center justify-center rounded-2xl",
              style.soft,
              style.text,
            )}
          >
            <Icon className="size-6" aria-hidden />
          </div>
          <div>
            <h2
              id={`team-heading-${section.key}`}
              className="font-medium text-2xl tracking-tight sm:text-3xl"
            >
              {section.name}
            </h2>
            <p className="mt-1.5 max-w-xl text-muted-foreground text-sm leading-relaxed">
              {section.description}
            </p>
          </div>
        </div>

        <span className="shrink-0 font-medium text-muted-foreground text-sm tabular-nums">
          {t("count", { count: section.projects.length })}
        </span>
      </div>

      {section.projects.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {section.projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              hoverBorderClass={style.hoverBorder}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed bg-card/50 px-6 py-10 text-center text-muted-foreground text-sm">
          {t("teamEmpty")}
        </div>
      )}
    </section>
  );
}
