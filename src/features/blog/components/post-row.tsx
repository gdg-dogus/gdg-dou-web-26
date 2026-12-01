import { Link } from "@/i18n/navigation";
import type { Post } from "../data";
import { InlineMarkdown } from "./markdown";
import { CategoryLabel, PostCover, PostMeta } from "./post-parts";

/**
 * Yazı listesindeki tek satır: solda şekle kırpılmış kapak, ortada başlık ve özet, sağda tarih.
 * Satırın tamamı tıklanır (başlıktaki linkin `after` katmanı satırı kaplar).
 */
export function PostRow({ post, headingLevel = "h3" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <li className="group relative grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-5 border-t py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[10rem_minmax(0,1fr)_12rem]">
      <PostCover post={post} sizes="(min-width: 640px) 10rem, 6rem" className="aspect-4/3" />
      <div className="min-w-0">
        <CategoryLabel post={post} />
        <Heading className="mt-2 font-medium text-lg leading-snug transition-colors group-hover:text-primary sm:text-2xl">
          <Link
            href={`/blog/${post.slug}`}
            className="rounded-sm after:absolute after:inset-0 after:rounded-3xl"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 max-w-2xl text-muted-foreground max-sm:hidden">
          <InlineMarkdown>{post.excerpt}</InlineMarkdown>
        </p>
        <PostMeta post={post} className="mt-3 lg:hidden" />
      </div>
      <PostMeta post={post} author stacked className="self-start pt-0.5 text-right max-lg:hidden" />
    </li>
  );
}
