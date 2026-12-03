import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { accents } from "@/components/accents";
import { PageHeader } from "@/components/page-header";
import { Shape } from "@/components/shapes";
import { MemberCard } from "@/features/team/components/member-card";
import { getTeams } from "@/features/team/data";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "team.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("team");
  const teams = getTeams();

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="space-y-14 pb-20">
        {teams.map((team, index) => {
          const accent = accents[index % accents.length];
          const headingId = `team-${team.key}`;

          return (
            <section key={team.key} aria-labelledby={headingId}>
              <div className="flex items-center gap-3">
                <Shape kind="circle" className={`size-4 ${accent.shape}`} />
                <h2 id={headingId} className="font-medium text-2xl">
                  {localize(team.name, locale)}
                </h2>
              </div>
              <p className="mt-3 max-w-3xl text-muted-foreground">
                {localize(team.description, locale)}
              </p>

              {team.members.length > 0 ? (
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {team.members.map((member) => (
                    <MemberCard key={member.name} member={member} locale={locale} />
                  ))}
                </ul>
              ) : (
                <p className="mt-6 rounded-3xl border bg-card p-6 text-muted-foreground">
                  {t("members.empty")}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
