import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { shapePaths } from "@/components/shape-paths";
import { asset, cn } from "@/lib/utils";
import { blogCategoryStyles } from "../category";
import type { Post } from "../data";

const stickerSizes = {
  sm: { box: "-right-2.5 -bottom-2.5 size-11", icon: "size-5" },
  lg: {
    box: "-right-3 -bottom-3 size-16 sm:-right-5 sm:-bottom-5 sm:size-24",
    icon: "size-7 sm:size-10",
  },
};

/**
 * Kapak görseli, yuvarlatılmış köşeli kutuda; sağ alt köşesinde kategori şeklinde, içinde
 * kategori ikonu olan bir rozet taşar. Üst öğede `group` varsa üzerine gelince görsel hafifçe
 * büyür, rozetin şekli döner. `surface`, rozetin etrafındaki boşluğun rengi (kartın zemini).
 */
export function PostCover({
  post,
  sizes,
  priority,
  sticker = "sm",
  surface = "background",
  className,
}: {
  post: Post;
  sizes: string;
  priority?: boolean;
  sticker?: keyof typeof stickerSizes;
  surface?: "background" | "card";
  className?: string;
}) {
  const style = blogCategoryStyles[post.category];
  const Icon = style.icon;
  const size = stickerSizes[sticker];

  return (
    <div aria-hidden className="relative">
      <div className={cn("relative overflow-hidden rounded-3xl border", style.soft, className)}>
        {post.cover ? (
          <Image
            src={asset(post.cover)}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : null}
      </div>
      <span className={cn("absolute", size.box)}>
        <svg
          viewBox="-8 -8 116 116"
          aria-hidden
          className="size-full transition-transform duration-700 ease-[cubic-bezier(.2,.9,.3,1.5)] group-hover:rotate-[90deg] motion-reduce:transition-none"
        >
          {/* Arkadaki kalın kontur zemin renginde: rozet görselden ayrılıyormuş gibi görünür. */}
          <path
            d={shapePaths[style.shape]}
            strokeWidth={12}
            paintOrder="stroke"
            strokeLinejoin="round"
            className={cn(style.fill, surface === "card" ? "stroke-card" : "stroke-background")}
          />
        </svg>
        <Icon aria-hidden className={cn("absolute inset-0 m-auto", size.icon, style.on)} />
      </span>
    </div>
  );
}

/** Kategori adı ve önünde kategorinin küçük şekli. */
export async function CategoryLabel({ post, className }: { post: Post; className?: string }) {
  const t = await getTranslations("blog.categories");
  const style = blogCategoryStyles[post.category];

  return (
    <p className={cn("inline-flex items-center gap-2 font-medium text-sm", className)}>
      <svg viewBox="0 0 100 100" aria-hidden className={cn("size-3.5 shrink-0", style.fill)}>
        <path d={shapePaths[style.shape]} />
      </svg>
      {t(post.category)}
      {post.externalUrl ? (
        <span className="rounded-full border px-2 py-0.5 font-normal text-muted-foreground text-xs">
          Medium
        </span>
      ) : null}
    </p>
  );
}

/**
 * Yayın tarihi ve okuma süresi. `author` verilirse başa yazar adı eklenir.
 * `stacked` ile her bilgi ayrı satıra geçer (dar sağ sütun için).
 */
export async function PostMeta({
  post,
  author,
  stacked,
  className,
}: {
  post: Post;
  author?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  const t = await getTranslations("blog");
  const format = await getFormatter();
  const parts = [
    author
      ? { key: "author", node: <span className="font-medium text-foreground">{post.author}</span> }
      : null,
    {
      key: "date",
      node: (
        <time dateTime={post.date.toISOString().slice(0, 10)}>
          {format.dateTime(post.date, { day: "numeric", month: "long", year: "numeric" })}
        </time>
      ),
    },
    { key: "reading", node: <span>{t("reading", { minutes: post.readingMinutes })}</span> },
  ].filter((part) => part !== null);

  return (
    <p
      className={cn("text-muted-foreground text-sm", stacked && "flex flex-col gap-0.5", className)}
    >
      {parts.map(({ key, node }, i) => (
        <Fragment key={key}>
          {i > 0 && !stacked ? ", " : null}
          {node}
        </Fragment>
      ))}
    </p>
  );
}
