import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { TeamProjectsSection } from "../data";
import { getTeamStyle } from "../team-styles";

/** Ekipler arası hızlı geçiş menüsü. */
export function TeamMenu({ sections }: { sections: TeamProjectsSection[] }) {
  const t = useTranslations("projects.menu");

  return (
    <section
      id="teams"
      aria-labelledby="teams-menu-title"
      className="scroll-mt-24 border-t pt-12 pb-6"
    >
      <p className="font-semibold text-g-blue-ink text-xs uppercase tracking-widest">
        {t("kicker")}
      </p>
      <h2 id="teams-menu-title" className="mt-3 text-headline">
        {t("title")}
      </h2>

      <nav aria-label={t("navLabel")} className="mt-6 flex flex-wrap gap-2.5">
        {sections.map((section, index) => {
          const style = getTeamStyle(section.key, index);
          const Icon = style.icon;
          return (
            <a
              key={section.key}
              href={`#team-${section.key}`}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-medium text-sm text-foreground transition-colors hover:bg-muted/60",
                style.hoverPill,
              )}
            >
              <Icon className={cn("size-4 shrink-0", style.text)} aria-hidden />
              <span>{section.name}</span>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
