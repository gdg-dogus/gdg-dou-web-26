"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const themes = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor },
] as const;

const groupClass = "flex rounded-full bg-muted p-1";
const optionClass =
  "inline-flex h-11 items-center justify-center rounded-full font-medium text-sm transition-colors";
const selectedClass = "bg-background text-foreground shadow-xs dark:bg-foreground/15";
const idleClass = "text-muted-foreground hover:text-foreground";

/** Mobil menünün altındaki dil ve tema seçimi. Seçeneklerin hepsi görünür, etkin olan dolgulu. */
export function MenuPreferences({ onNavigate }: { onNavigate: () => void }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label={t("locale.label")} className={groupClass}>
        {routing.locales.map((l) => (
          <Link
            key={l}
            href={pathname}
            locale={l}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            onClick={onNavigate}
            className={cn(
              optionClass,
              "px-4 max-[22rem]:px-3",
              l === locale ? selectedClass : idleClass,
            )}
          >
            {t(`locale.names.${l}`)}
          </Link>
        ))}
      </nav>

      <fieldset className={groupClass}>
        <legend className="sr-only">{t("theme.label")}</legend>
        {themes.map(({ value, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={theme === value}
            aria-label={t(`theme.${value}`)}
            onClick={() => setTheme(value)}
            className={cn(
              optionClass,
              "w-11 max-[22rem]:w-9",
              theme === value ? selectedClass : idleClass,
            )}
          >
            <Icon aria-hidden className="size-[1.125rem]" />
          </button>
        ))}
      </fieldset>
    </div>
  );
}
