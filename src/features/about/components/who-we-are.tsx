import { useTranslations } from "next-intl";

/** "Biz kimiz?": topluluğu anlatan tek paragraf, başlık boyuna yakın yazıyla. */
export function WhoWeAre() {
  const t = useTranslations("about.who");

  return (
    <section
      aria-labelledby="who-title"
      className="mt-20 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12"
    >
      <h2 id="who-title" className="text-headline">
        {t("title")}
      </h2>
      <p className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{t("body")}</p>
    </section>
  );
}
