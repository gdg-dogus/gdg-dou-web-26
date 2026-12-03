import { MapPin, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MediumIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/brand-icons";
import { Logo } from "@/components/logo";
import { Shape } from "@/components/shapes";
import { navItems, siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

const socialLinks = [
  { href: siteConfig.chapterUrl, label: "GDG Community", Icon: Users },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.socials.x, label: "X", Icon: XIcon },
  { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: siteConfig.socials.medium, label: "Medium", Icon: MediumIcon },
] as const;

/** Dış linkler sitenin geri kalanı gibi yeni sekmede açılır. */
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const footerLinkClass =
  "inline-flex min-h-11 items-center gap-2.5 rounded-sm text-muted-foreground transition-colors hover:text-primary";

const shapeClass =
  "size-12 transition-transform duration-300 ease-out motion-safe:hover:scale-110 sm:size-16";

export function SiteFooter() {
  const t = useTranslations("common");
  const newTab = <span className="sr-only"> {t("footer.newTab")}</span>;

  return (
    <footer className="relative isolate mt-24 overflow-hidden rounded-t-[2.5rem] border-x border-t bg-footer sm:mt-32 sm:rounded-t-[4rem]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-0.2em] select-none whitespace-nowrap text-center font-semibold text-[clamp(5rem,22vw,22rem)] text-primary/[0.07] leading-none tracking-[-0.075em] [font-variation-settings:'ROND'_100] dark:text-foreground/[0.06]"
      >
        GDG DOU
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-[clamp(3rem,9vw,8rem)] sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b py-10 sm:flex-row sm:items-center sm:py-14">
          <h2 className="text-[clamp(2rem,1.2rem+2.5vw,3.5rem)] leading-[1.12] tracking-tight">
            {t("footer.headline")}
            <br />
            <span className="text-primary">{t("footer.headlineAccent")}</span>
          </h2>
          <div aria-hidden className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Shape
              kind="cookie"
              className={`${shapeClass} -rotate-12 fill-g-blue motion-safe:hover:rotate-12`}
            />
            <Shape
              kind="pill"
              className={`${shapeClass} -rotate-45 fill-g-red motion-safe:hover:-rotate-12`}
            />
            <Shape
              kind="clover"
              className={`${shapeClass} rotate-12 fill-g-yellow motion-safe:hover:-rotate-12`}
            />
            <Shape
              kind="square"
              className={`${shapeClass} rotate-12 fill-g-green motion-safe:hover:rotate-0`}
            />
          </div>
        </div>

        {/* DOM sırası her ekranda görsel sırayla aynı: klavyeyle gezinme soldan sağa, yukarıdan aşağı. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:gap-x-10 sm:py-12 lg:grid-cols-[1.3fr_0.75fr_0.75fr_1.2fr] lg:gap-x-8">
          <div className="col-span-2 sm:col-span-1">
            <Logo className="w-fit" />
            <p className="mt-5 max-w-xs text-muted-foreground leading-relaxed">
              {t("footer.description")}
            </p>
            <p className="mt-5 flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin aria-hidden className="size-4 shrink-0 text-primary" />
              {t("footer.location")}
            </p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h3 id="footer-pages" className="mb-3 font-medium text-sm">
              {t("footer.pages")}
            </h3>
            <ul className="text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 id="footer-socials" className="mb-3 font-medium text-sm">
              {t("footer.socials")}
            </h3>
            <ul aria-labelledby="footer-socials" className="text-sm">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a href={href} {...external} className={footerLinkClass}>
                    <Icon className="size-4 shrink-0" />
                    {label}
                    {newTab}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 self-start rounded-3xl border border-whatsapp/30 bg-card p-6 shadow-sm dark:border-whatsapp/20 dark:bg-whatsapp/5 dark:shadow-none sm:col-span-1">
            <WhatsAppIcon className="mb-4 size-6 text-whatsapp-foreground dark:text-whatsapp" />
            <h3 className="font-medium text-lg">{t("footer.communityTitle")}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {t("footer.communityBody")}
            </p>
            <a
              href={siteConfig.socials.whatsapp}
              {...external}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-center font-medium text-sm text-whatsapp-foreground transition-colors hover:bg-whatsapp-hover focus-visible:outline-whatsapp"
            >
              <WhatsAppIcon className="size-5 shrink-0" />
              <span>{t("footer.joinWhatsapp")}</span>
              {newTab}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t py-6 text-muted-foreground text-sm lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-xl space-y-2">
            <p className="leading-relaxed">
              © {new Date().getFullYear()} {t("site.name")}. {t("footer.source")}
            </p>
            <p className="text-xs leading-relaxed">{t("footer.disclaimer")}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={siteConfig.repoUrl}
              {...external}
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2.5 rounded-full border px-4 transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
              {t("footer.sourceLink")}
              {newTab}
            </a>
            <a
              href="#page-top"
              className="inline-flex min-h-11 items-center rounded-full px-4 transition-colors hover:bg-muted hover:text-foreground"
            >
              {t("footer.backToTop")}
            </a>
          </div>
        </div>
      </div>
      <div aria-hidden className="relative z-10 grid h-1.5 grid-cols-4">
        <div className="bg-g-blue" />
        <div className="bg-g-red" />
        <div className="bg-g-yellow" />
        <div className="bg-g-green" />
      </div>
    </footer>
  );
}
