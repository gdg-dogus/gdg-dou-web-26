import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { shapePaths } from "@/components/shape-paths";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { blogCategoryStyles } from "../category";
import type { Post } from "../data";
import { InlineMarkdown } from "./markdown";
import { CategoryLabel, PostCover, PostMeta } from "./post-parts";

/** Blog sayfasının başındaki en yeni yazı: büyük kapak ve başlık. */
export async function FeaturedPost({ post }: { post: Post }) {
  const t = await getTranslations("blog");
  const style = blogCategoryStyles[post.category];

  return (
    <article className="group relative isolate grid overflow-hidden items-center gap-8 rounded-4xl border bg-card p-4 sm:p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12 lg:p-8">
      {/* Kartın sağ üst köşesinden taşan büyük, soluk kategori şekli. */}
      <svg
        viewBox="0 0 100 100"
        aria-hidden
        className={cn(
          "absolute -top-36 -right-36 -z-10 size-80 opacity-10 dark:opacity-15 transition-transform duration-1000 ease-out group-hover:rotate-45 motion-reduce:transition-none",
          style.fill,
        )}
      >
        <path d={shapePaths[style.shape]} />
      </svg>
      <PostCover
        post={post}
        sizes="(min-width: 768px) 32rem, 100vw"
        priority
        sticker="lg"
        surface="card"
        className="aspect-4/3"
      />
      <div className="md:py-4 md:pr-4">
        <CategoryLabel post={post} />
        <h2 className="mt-4 text-headline transition-colors group-hover:text-primary">
          <Link
            href={`/blog/${post.slug}`}
            className="rounded-sm after:absolute after:inset-0 after:rounded-4xl"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 line-clamp-3 max-w-2xl text-lg text-muted-foreground">
          <InlineMarkdown>{post.excerpt}</InlineMarkdown>
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <PostMeta post={post} author />
          <span className="inline-flex items-center gap-1.5 font-medium text-primary text-sm">
            {t("read")}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
