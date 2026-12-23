import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { TeamProjectSection } from "@/features/projects/components/team-project-section";
import { getProjectSections } from "@/features/projects/data";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.meta" });
  return pageMetadata({
    locale,
    path: "/projects",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const sections = getProjectSections(locale);

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />

      {sections.length > 1 ? (
        <nav aria-label={t("teams")} className="flex flex-wrap gap-2 pb-12">
          {sections.map((section) => (
            <a
              key={section.key}
              href={`#team-${section.key}`}
              className="rounded-full border bg-card px-4 py-2 font-medium text-sm transition-colors hover:bg-muted"
            >
              {section.name}
            </a>
          ))}
        </nav>
      ) : null}

      <div>
        {sections.map((section, index) => (
          <TeamProjectSection key={section.key} section={section} index={index} />
        ))}
      </div>
    </>
  );
}
