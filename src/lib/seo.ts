import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { type Locale, routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/utils";

const ogLocales: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };

/** Kendi görseli olmayan sayfalar paylaşıldığında görünen 1200×630 kapak. */
const defaultImage = {
  url: absoluteUrl("/images/og.png"),
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

/** Bir sayfanın dile göre tam adresi: ("tr", "/events") → https://…/tr/events/ */
export function pageUrl(locale: Locale, path = "") {
  return absoluteUrl(`/${locale}${path}/`);
}

/** Aynı sayfanın dillerdeki adresleri (hreflang). Dili eşleşmeyenler varsayılan dile gider. */
export function languageUrls(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, pageUrl(locale, path)])),
    "x-default": pageUrl(routing.defaultLocale, path),
  };
}

type PageMetadataInput = {
  locale: Locale;
  /** Dil ön eki olmadan sayfa yolu, ör. "/events". Ana sayfada boş. */
  path?: string;
  /** Boşsa layout'taki site adı kullanılır. */
  title?: string;
  description: string;
  /** Paylaşım görseli: `public/` yolu ya da tam adres. */
  image?: string;
  /** Asıl adres bu sayfa değilse (ör. Medium yazısı). Verilirse hreflang yazılmaz. */
  canonical?: string;
  article?: { publishedTime?: string; authors?: string[] };
};

/**
 * Sayfaların ortak meta verisi: canonical, hreflang, Open Graph ve X kartı.
 * Next.js `openGraph` alanını layout'takiyle birleştirmez, tümüyle değiştirir; bu yüzden
 * her sayfa eksiksiz bir nesneyi buradan almalı.
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image,
  canonical,
  article,
}: PageMetadataInput): Metadata {
  const url = pageUrl(locale, path);
  const shared = {
    siteName: siteConfig.name,
    title: title ?? siteConfig.name,
    description,
    url: canonical ?? url,
    locale: ogLocales[locale],
    images: [image ? { url: absoluteUrl(image) } : defaultImage],
  };

  return {
    ...(title ? { title } : {}),
    description,
    alternates: canonical ? { canonical } : { canonical: url, languages: languageUrls(path) },
    openGraph: article
      ? { ...shared, type: "article", ...article }
      : {
          ...shared,
          type: "website",
          alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
        },
    twitter: { card: "summary_large_image" },
  };
}
