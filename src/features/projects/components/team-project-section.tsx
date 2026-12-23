import Image from "next/image";
import { useTranslations } from "next-intl";
import { asset, cn } from "@/lib/utils";
import type { ProjectView, TeamProjectsSection } from "../data";
import { teamGround } from "../team-styles";
import { ProjectInfo } from "./project-info";

function Cover({
  project,
  sizes,
  priority,
  className,
}: {
  project: ProjectView;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const t = useTranslations("projects");
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-muted", className)}>
      <Image
        src={asset(project.cover)}
        alt={t("coverAlt", { title: project.title })}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

/**
 * Bir ekibin projeleri: en yenisi ekip renginde geniş kartta, diğerleri altında ikişerli.
 * Sayfanın renkli kısmı projelerin kendi kapakları olduğu için başka süs yok.
 */
export function TeamProjectSection({
  section,
  index,
}: {
  section: TeamProjectsSection;
  index: number;
}) {
  const [latest, ...rest] = section.projects;

  return (
    <section
      id={`team-${section.key}`}
      aria-labelledby={`team-heading-${section.key}`}
      className="mt-24 scroll-mt-24 first:mt-0"
    >
      <h2 id={`team-heading-${section.key}`} className="font-medium text-xl">
        {section.name}
      </h2>

      <article
        className={cn(
          "mt-5 grid items-center gap-6 rounded-4xl p-3 pb-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10 lg:pr-10 lg:pb-3",
          teamGround(section.key),
        )}
      >
        <Cover
          project={latest}
          priority={index === 0}
          sizes="(min-width: 1024px) 42rem, 100vw"
          className="rounded-3xl"
        />
        <div className="px-3 lg:px-0 lg:py-6">
          <h3 className="text-headline">{latest.title}</h3>
          <ProjectInfo project={latest} />
        </div>
      </article>

      {rest.length > 0 ? (
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {rest.map((project) => (
            <article key={project.slug}>
              <Cover
                project={project}
                sizes="(min-width: 640px) 34rem, 100vw"
                className="rounded-3xl"
              />
              <h3 className="mt-6 font-medium text-2xl">{project.title}</h3>
              <ProjectInfo project={project} quiet />
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
