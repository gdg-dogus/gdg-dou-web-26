import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { asset } from "@/lib/utils";
import { type Post, plainExcerpt } from "./data";

/**
 * Google'ın "Makale" zengin sonucu için schema.org verisi (JSON-LD).
 * Doğrulamak için: https://search.google.com/test/rich-results
 */
export function postJsonLd(post: Post, locale: Locale) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: plainExcerpt(post),
    datePublished: post.date.toISOString().slice(0, 10),
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "GDG on Campus DOU", url: siteConfig.url },
    image: post.cover ? [new URL(asset(post.cover), siteConfig.url).toString()] : undefined,
    url: `${siteConfig.url}/${locale}/blog/${post.slug}/`,
    inLanguage: post.locale,
    keywords: post.tags.length > 0 ? post.tags.join(", ") : undefined,
  };

  // </script> kapanışı JSON'un içinden HTML'i bozamasın diye "<" kaçışlanır.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
