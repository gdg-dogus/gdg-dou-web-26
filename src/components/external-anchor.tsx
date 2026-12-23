import { useTranslations } from "next-intl";

/**
 * Siteden dışarı çıkan link: yeni sekmede açılır ve ekran okuyuculara bunu söyler.
 * `<Button asChild>` içinde de kullanılabilir. Site içi linkler için `@/i18n/navigation`'daki `Link`.
 */
export function ExternalAnchor({ children, ...props }: React.ComponentProps<"a">) {
  const t = useTranslations("common");
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {t("footer.newTab")}</span>
    </a>
  );
}
