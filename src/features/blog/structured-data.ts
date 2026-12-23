import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pageUrl } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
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
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    image: post.cover ? [absoluteUrl(post.cover)] : undefined,
    url: pageUrl(locale, `/blog/${post.slug}`),
    inLanguage: post.locale,
    keywords: post.tags.length > 0 ? post.tags.join(", ") : undefined,
  };

  // </script> kapanışı JSON'un içinden HTML'i bozamasın diye "<" kaçışlanır.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
