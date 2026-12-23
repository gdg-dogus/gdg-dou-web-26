import { Globe } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/brand-icons";
import { Shape } from "@/components/shapes";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/localized";
import { asset, cn, initials } from "@/lib/utils";
import type { TeamLook } from "../look";
import type { Member } from "../schema";

type SocialLink = "linkedin" | "github" | "instagram" | "website";

const socialLinks: {
  key: SocialLink;
  Icon: (props: { className?: string }) => React.ReactNode;
}[] = [
  { key: "linkedin", Icon: LinkedInIcon },
  { key: "github", Icon: GitHubIcon },
  { key: "instagram", Icon: InstagramIcon },
  { key: "website", Icon: Globe },
];

/** Üye kartı: ekibin renkli şeklinin içinde fotoğraf ya da baş harfler. Üzerine gelince şekil döner. */
export async function MemberCard({
  member,
  locale,
  look,
}: {
  member: Member;
  locale: Locale;
  look: TeamLook;
}) {
  const t = await getTranslations("team");
  const socialLabels: Record<SocialLink, string> = {
    linkedin: t("members.linkedin"),
    github: t("members.github"),
    instagram: t("members.instagram"),
    website: t("members.website"),
  };

  const links = socialLinks.flatMap(({ key, Icon }) => {
    const href = member.links?.[key];
    return href ? [{ key, Icon, href }] : [];
  });

  return (
    <li className="group flex min-w-0 flex-col rounded-3xl border bg-card p-5 transition-colors hover:border-foreground/20 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="relative size-16 shrink-0 sm:size-18">
          <Shape
            kind={look.shape}
            className={cn(
              "absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:rotate-60",
              look.accent.shape,
            )}
          />
          {member.photo ? (
            <div className="absolute inset-1.5 overflow-hidden rounded-full">
              <Image
                src={asset(member.photo)}
                alt={member.name}
                fill
                sizes="(min-width: 640px) 4rem, 3.25rem"
                className="object-cover"
                unoptimized
              />
            </div>
          ) : (
            <span
              aria-hidden
              className={cn(
                "absolute inset-0 flex items-center justify-center font-medium text-xl [font-variation-settings:'ROND'_100]",
                look.accent.on,
              )}
            >
              {initials(member.name)}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 pt-1">
          <h3 className="wrap-break-word font-medium text-lg leading-snug">{member.name}</h3>
          <p className="mt-1 text-muted-foreground text-sm">{localize(member.role, locale)}</p>
          {member.lead ? (
            <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-muted py-1 pr-3 pl-2 font-medium text-xs">
              <Shape kind={look.shape} className={cn("size-3", look.accent.shape)} />
              {t("members.lead")}
            </p>
          ) : null}
        </div>
      </div>

      {member.bio ? (
        <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
          {localize(member.bio, locale)}
        </p>
      ) : null}

      {links.length > 0 ? (
        <ul className="mt-auto flex gap-2 pt-5">
          {links.map(({ key, Icon, href }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={socialLabels[key]}
                title={socialLabels[key]}
                className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:text-foreground"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
