import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectsHero } from "@/features/projects/components/projects-hero";
import { TeamMenu } from "@/features/projects/components/team-menu";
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
  const sections = getProjectSections(locale);

  return (
    <>
      <ProjectsHero />
      <TeamMenu sections={sections} />
      <div>
        {sections.map((section, index) => (
          <TeamProjectSection key={section.key} section={section} index={index} />
        ))}
      </div>
    </>
  );
}
