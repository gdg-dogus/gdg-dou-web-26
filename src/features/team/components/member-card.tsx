import { BriefcaseBusiness, Camera, Code2, Globe, UserRound } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";
import { asset } from "@/lib/utils";
import type { Member } from "../schema";

type SocialLink = "linkedin" | "github" | "instagram" | "website";

const socialLinks: {
  key: SocialLink;
  Icon: typeof BriefcaseBusiness;
}[] = [
  { key: "linkedin", Icon: BriefcaseBusiness },
  { key: "github", Icon: Code2 },
  { key: "instagram", Icon: Camera },
  { key: "website", Icon: Globe },
];

export async function MemberCard({ member, locale }: { member: Member; locale: Locale }) {
  const t = await getTranslations("team");
  const socialLabels: Record<SocialLink, string> = {
    linkedin: t("members.linkedin"),
    github: t("members.github"),
    instagram: t("members.instagram"),
    website: t("members.website"),
  };

  return (
    <li className="flex min-w-0 flex-col rounded-3xl border bg-card p-5 transition-transform hover:-translate-y-0.5 motion-reduce:transform-none sm:p-6">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-secondary text-secondary-foreground sm:size-[4.5rem]">
          {member.photo ? (
            <Image
              src={asset(member.photo)}
              alt={member.name}
              fill
              sizes="(min-width: 640px) 4.5rem, 4rem"
              className="object-cover"
              unoptimized
            />
          ) : (
            <span className="flex size-full items-center justify-center" aria-hidden>
              <UserRound className="size-8" strokeWidth={1.5} />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-medium text-lg leading-snug">{member.name}</h3>
          <p className="mt-1 text-muted-foreground text-sm">{localize(member.role, locale)}</p>
        </div>
      </div>

      {member.lead ? (
        <span className="mt-4 w-fit rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground text-xs">
          {t("members.lead")}
        </span>
      ) : null}

      {member.bio ? (
        <p className="mt-4 text-muted-foreground text-sm">{localize(member.bio, locale)}</p>
      ) : null}

      {member.links && Object.values(member.links).some(Boolean) ? (
        <ul className="mt-auto flex gap-2 pt-5">
          {socialLinks.map(({ key, Icon }) => {
            const href = member.links?.[key];
            if (!href) return null;
            return (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={socialLabels[key]}
                  title={socialLabels[key]}
                  className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:text-foreground"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </li>
  );
}
