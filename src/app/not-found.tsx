import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { themeScript } from "@/lib/theme-script";

// GitHub Pages bilinmeyen her adreste bu tek sayfayı (404.html) gösterir; hangi dilde olduğunu
// sunucu bilemez. Bu yüzden iki dil de HTML'de durur, adres /en/ ile başlıyorsa İngilizcesi,
// yoksa Türkçesi görünür. JavaScript kapalıysa ikisi birden görünür.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const localeScript = `(function(){var d=document.documentElement,l=location.pathname.indexOf(${JSON.stringify(`${base}/en/`)})===0?"en":"tr";d.lang=l;d.dataset.locale=l})()`;

const hiddenIn = {
  tr: "in-data-[locale=en]:hidden",
  en: "in-data-[locale=tr]:hidden",
} as const;

export default async function NotFound() {
  const blocks = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      t: await getTranslations({ locale, namespace: "common.notFound" }),
    })),
  );

  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <title>{`404 | ${siteConfig.name}`}</title>
        <meta name="color-scheme" content="light dark" />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: sabit, kullanıcı girdisi içermeyen tema ve dil betiği
          dangerouslySetInnerHTML={{ __html: `${themeScript}${localeScript}` }}
        />
      </head>
      <body className="flex min-h-dvh items-center font-sans">
        <main className="mx-auto w-full max-w-xl space-y-12 px-6 py-16">
          <p className="font-medium text-6xl text-primary">404</p>
          {blocks.map(({ locale, t }) => (
            <section key={locale} lang={locale} className={hiddenIn[locale]}>
              <h1 className="text-headline">{t("title")}</h1>
              <p className="mt-3 text-muted-foreground">{t("body")}</p>
              <Button asChild size="lg" className="mt-8">
                <Link href={`/${locale}/`}>{t("home")}</Link>
              </Button>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
