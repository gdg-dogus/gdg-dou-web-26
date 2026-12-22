import type { MetadataRoute } from "next";
import { navItems } from "@/config/site";
import { getPosts } from "@/features/blog/data";
import { getEvents } from "@/features/events/data";
import { routing } from "@/i18n/routing";
import { languageUrls, pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Bütün sayfalar iki dilde. Medium yazılarının asıl adresi Medium olduğu için burada yer almaz. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    ...navItems.map((item) => item.href),
    ...(await getEvents()).map((e) => `/events/${e.slug}`),
  ];
  const pages = paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: pageUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  );

  const posts = await Promise.all(
    routing.locales.map(async (locale) =>
      (await getPosts(locale))
        // Çevirisi olmayan yazı sadece yazıldığı dilde listelenir.
        .filter((post) => !post.externalUrl && post.locale === locale)
        .map((post) => ({ url: pageUrl(locale, `/blog/${post.slug}`), lastModified: post.date })),
    ),
  );

  return [...pages, ...posts.flat()];
}
