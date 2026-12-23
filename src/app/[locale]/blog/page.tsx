import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { FeaturedPost } from "@/features/blog/components/featured-post";
import { PostFilter } from "@/features/blog/components/post-filter";
import { PostRow } from "@/features/blog/components/post-row";
import { getPosts } from "@/features/blog/data";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog.meta" });
  return pageMetadata({
    locale,
    path: "/blog",
    title: t("title"),
    description: t("description"),
  });
}

/** Blog: content/blog altındaki yazılar ve siteConfig.mediumFeeds hesaplarındaki Medium yazıları. */
export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const [featured, ...rest] = await getPosts(locale);

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />

      {featured ? (
        <FeaturedPost post={featured} />
      ) : (
        <p className="rounded-4xl border border-dashed p-10 text-center text-muted-foreground">
          {t("empty")}
        </p>
      )}

      {rest.length > 0 ? (
        <PostFilter
          items={rest.map((post) => ({
            slug: post.slug,
            category: post.category,
            node: <PostRow post={post} />,
          }))}
        />
      ) : null}
    </>
  );
}
