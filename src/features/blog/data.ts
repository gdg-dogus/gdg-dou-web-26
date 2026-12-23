import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { CONTENT_DIR } from "@/lib/content";
import { fetchMediumPosts } from "./medium";
import { type PostFrontmatter, postFrontmatterSchema } from "./schema";

export type Post = PostFrontmatter & {
  slug: string;
  locale: Locale;
  /** Yazının gövdesi: content/blog yazılarında Markdown, Medium yazılarında HTML. */
  body: string;
  format: "markdown" | "html";
  readingMinutes: number;
  /** Medium'dan gelen yazılarda orijinal yazının linki */
  externalUrl?: string;
};

const BLOG_DIR = path.join(CONTENT_DIR, "blog");
const FILE = /^(?<slug>[a-z0-9_~-]+)\.(?<locale>tr|en)\.md$/;

function readPost(file: string): Post {
  const match = FILE.exec(file);
  if (!match?.groups) throw new Error(`Blog dosya adı hatalı: ${file} (beklenen: slug.tr.md)`);
  const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
  const result = postFrontmatterSchema.safeParse(data);
  if (!result.success) throw new Error(`content/blog/${file}\n${z.prettifyError(result.error)}`);
  return {
    ...result.data,
    slug: match.groups.slug,
    locale: match.groups.locale as Locale,
    body: content,
    format: "markdown",
    readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
  };
}

let mediumCache: Promise<Post[]> | undefined;

async function getMediumPosts() {
  mediumCache ??= fetchMediumPosts().then((posts) =>
    posts.map(({ html, ...p }) => ({
      ...p,
      body: html,
      format: "html" as const,
      readingMinutes: Math.max(
        1,
        Math.round(html.replace(/<[^>]*>/g, " ").split(/\s+/).length / 200),
      ),
    })),
  );
  return mediumCache;
}

/**
 * İstenen dildeki yazılar, content/blog ve Medium birlikte, en yeni önce.
 * O dilde çevirisi olmayan yazı diğer dilde gösterilir.
 */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const local = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost);
  const bySlug = new Map<string, Post>();
  for (const p of local) {
    const current = bySlug.get(p.slug);
    if (!current || p.locale === locale) bySlug.set(p.slug, p);
  }
  for (const p of await getMediumPosts()) {
    if (bySlug.has(p.slug)) throw new Error(`Aynı blog slug'ı iki kez kullanılmış: ${p.slug}`);
    bySlug.set(p.slug, p);
  }
  return [...bySlug.values()].sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function getPost(slug: string, locale: Locale) {
  return (await getPosts(locale)).find((p) => p.slug === slug);
}

/**
 * Özetin düz metin hali; listeler ve meta açıklaması için. Kalın, italik, kod ve link işaretleri
 * atılır, `API_KEY` gibi kelime içindeki karakterler kalır.
 */
export function plainExcerpt(post: Post) {
  return post.excerpt
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(?=\S)(.+?)\1/g, "$2")
    .replace(/(?<!\w)([*_])(?=\S)(.+?)\1(?!\w)/g, "$2");
}

/** Yazının altında önerilecek diğer yazılar: önce aynı kategoridekiler, sonra en yeniler. */
export async function getRelatedPosts(post: Post, locale: Locale, limit = 3) {
  const others = (await getPosts(locale)).filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, limit);
}
