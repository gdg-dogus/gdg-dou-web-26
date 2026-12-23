import { useTranslations } from "next-intl";
import { pageLooks } from "@/components/page-looks";
import { Shape } from "@/components/shapes";
import { navItems } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const pages = navItems.filter((item) => item.key !== "about");

/** "Neler yapıyoruz?": her iş, sitedeki kendi sayfasına giden büyük bir satır. */
export function WhatWeDo() {
  const t = useTranslations("about.work");
  const tn = useTranslations("common.nav");

  return (
    <section aria-labelledby="work-title" className="mt-28">
      <h2 id="work-title" className="text-headline">
        {t("title")}
      </h2>
      <ul className="mt-8 divide-y border-y">
        {pages.map(({ href, key }) => {
          const look = pageLooks[key];
          return (
            <li key={key}>
              <Link
                href={href}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-1 py-6 md:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-x-8"
              >
                <Shape
                  kind={look.shape}
                  className={cn(
                    "size-10 transition-transform duration-700 ease-[cubic-bezier(.2,.9,.3,1.5)] group-hover:rotate-90 motion-reduce:transition-none",
                    look.fill,
                  )}
                />
                <span className="text-2xl transition-colors [font-variation-settings:'ROND'_100] group-hover:text-primary sm:text-3xl">
                  {tn(key)}
                </span>
                <span className="col-start-2 text-muted-foreground md:col-start-3">
                  {t(`items.${key}`)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
