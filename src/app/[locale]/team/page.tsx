import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Shape } from "@/components/shapes";
import { MemberCard } from "@/features/team/components/member-card";
import { getTeams } from "@/features/team/data";
import { teamLook } from "@/features/team/look";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "team.meta" });
  return pageMetadata({
    locale,
    path: "/team",
    title: t("title"),
    description: t("description"),
  });
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("team");
  const teams = getTeams();

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />

      <nav aria-label={t("nav")} className="pb-14">
        <ul className="flex gap-2 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2 sm:flex-wrap">
          {teams.map((team, index) => {
            const look = teamLook(index, team.key);
            return (
              <li key={team.key}>
                <a
                  href={`#${team.key}`}
                  className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-card py-1.5 pr-4 pl-1.5 font-medium text-sm transition-colors hover:bg-muted"
                >
                  <span className="relative block size-7 shrink-0">
                    <Shape
                      kind={look.shape}
                      className={cn(
                        "size-full transition-transform duration-500 group-hover:rotate-90",
                        look.accent.shape,
                      )}
                    />
                    <look.Icon
                      aria-hidden
                      className={cn("absolute inset-0 m-auto size-3.5", look.accent.on)}
                    />
                  </span>
                  {localize(team.name, locale)}
                  <span className="text-muted-foreground tabular-nums">{team.members.length}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-16 pb-24 sm:space-y-20">
        {teams.map((team, index) => {
          const look = teamLook(index, team.key);
          const headingId = `team-${team.key}-title`;

          return (
            <section
              key={team.key}
              id={team.key}
              aria-labelledby={headingId}
              className="scroll-mt-24 border-t pt-10 lg:grid lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-12"
            >
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-center gap-3">
                  <span className="relative block size-16 shrink-0">
                    <Shape kind={look.shape} className={cn("size-full", look.accent.shape)} />
                    <look.Icon
                      aria-hidden
                      strokeWidth={1.75}
                      className={cn("absolute inset-0 m-auto size-7", look.accent.on)}
                    />
                  </span>
                  <span className="font-medium text-muted-foreground text-sm tabular-nums">
                    {t("people", { count: team.members.length })}
                  </span>
                </div>
                <h2 id={headingId} className="mt-5 text-headline">
                  {localize(team.name, locale)}
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  {localize(team.description, locale)}
                </p>
              </div>

              {team.members.length > 0 ? (
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-0">
                  {team.members.map((member) => (
                    <MemberCard key={member.name} member={member} locale={locale} look={look} />
                  ))}
                </ul>
              ) : (
                <p className="mt-8 flex items-center gap-3 rounded-3xl border border-dashed p-6 text-muted-foreground lg:mt-0">
                  <Shape kind={look.shape} className="size-6 shrink-0 fill-foreground/10" />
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
