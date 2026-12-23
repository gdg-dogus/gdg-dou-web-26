import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExternalAnchor } from "@/components/external-anchor";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/features/blog/components/markdown";
import { CategoryLabel, PostMeta } from "@/features/blog/components/post-parts";
import { PostRow } from "@/features/blog/components/post-row";
import { getPost, getPosts, getRelatedPosts, plainExcerpt } from "@/features/blog/data";
import { postJsonLd } from "@/features/blog/structured-data";
import { ShareButton } from "@/features/events/components/share-button";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { pageMetadata, pageUrl } from "@/lib/seo";
import { asset } from "@/lib/utils";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts(routing.defaultLocale)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug, locale);
  if (!post) return {};
  // Medium yazısının asıl adresi Medium'daki sayfası, çevirisi olmayan yazınınki de yazıldığı dildeki
  // sayfa; arama motorları onu esas alsın.
  const canonical =
    post.externalUrl ??
    (post.locale === locale ? undefined : pageUrl(post.locale, `/blog/${post.slug}`));
  return {
    ...pageMetadata({
      locale,
      path: `/blog/${post.slug}`,
      title: post.title,
      description: plainExcerpt(post),
      image: post.cover,
      canonical,
      article: { publishedTime: post.date.toISOString(), authors: [post.author] },
    }),
    authors: [{ name: post.author }],
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getPost(slug, locale);
  if (!post) notFound();

  const t = await getTranslations("blog");
  const related = await getRelatedPosts(post, locale);
  // Bu dilde çevirisi olmayan yazı diğer dilde gösterilir; ekran okuyucular doğru dilde okusun.
  const fallback = post.locale !== locale;

  return (
    <article className="pt-8 sm:pt-12">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: içerik dosyalarından üretilen, "<" karakteri kaçışlanmış JSON
        dangerouslySetInnerHTML={{ __html: postJsonLd(post, locale) }}
      />

      <Link
        href="/blog"
        className="group -my-3 inline-flex items-center gap-2 py-3 rounded-sm text-muted-foreground text-sm hover:text-foreground"
      >
        <ArrowLeft
          aria-hidden
          className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
        />
        {t("all")}
      </Link>

      <header lang={fallback ? post.locale : undefined} className="mt-10 max-w-4xl">
        <CategoryLabel post={post} />
        <h1 className="mt-4 text-[clamp(2rem,1.3rem+2.8vw,3.5rem)] leading-[1.08] tracking-[-0.03em]">
          {post.title}
        </h1>
        <PostMeta post={post} author className="mt-6 text-base" />
      </header>

      {post.cover ? (
        <div className="relative mt-10 aspect-video overflow-hidden rounded-4xl border bg-muted md:aspect-[2/1]">
          <Image
            src={asset(post.cover)}
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 72rem, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
        <div>
          {fallback ? (
            <p className="mb-8 max-w-prose rounded-2xl bg-muted px-5 py-4 text-muted-foreground text-sm">
              {t("post.fallback")}
            </p>
          ) : null}
          <div lang={fallback ? post.locale : undefined} className="text-lg">
            <Markdown html={post.format === "html"}>{post.body}</Markdown>
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {post.tags.length > 0 ? (
            <div>
              <h2 className="text-muted-foreground text-sm">{t("post.tags")}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-full border px-3 py-1 text-sm">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="space-y-3">
            {post.externalUrl ? (
              <Button asChild size="lg" className="w-full">
                <ExternalAnchor href={post.externalUrl}>
                  {t("post.medium")}
                  <ArrowUpRight aria-hidden />
                </ExternalAnchor>
              </Button>
            ) : null}
            <ShareButton title={post.title} />
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="mt-32">
          <h2 id="related-title" className="text-headline">
            {t("post.related")}
          </h2>
          <ul className="mt-8 border-b">
            {related.map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
