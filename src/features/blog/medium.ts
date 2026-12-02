import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import type { BlogCategory } from "./schema";

/**
 * Medium hesaplarındaki yazılar (siteConfig.mediumFeeds). RSS akışı build sırasında okunur;
 * Medium'a ulaşılamazsa sadece content/blog kullanılır.
 * Yerelde kapatmak için: MEDIUM_POSTS=off pnpm dev
 *
 * Not: Medium RSS akışı her hesabın sadece son 10 yazısını verir.
 */

export type MediumPost = {
  slug: string;
  locale: Locale;
  title: string;
  date: Date;
  author: string;
  category: BlogCategory;
  tags: string[];
  cover?: string;
  excerpt: string;
  /** Medium'un verdiği HTML; sayfada temizlenerek (rehype-sanitize) çizilir. */
  html: string;
  externalUrl: string;
};

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string) {
  return text.replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, code: string) => {
    if (code.startsWith("#x") || code.startsWith("#X"))
      return String.fromCodePoint(Number.parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(Number(code.slice(1)));
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** RSS'teki bir etiketin içeriği. CDATA olduğu gibi, düz metin entity'leri çözülerek döner. */
function field(xml: string, tag: string) {
  const match = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(xml);
  if (!match) return undefined;
  const raw = match[1].trim();
  const cdata = /^<!\[CDATA\[([\s\S]*)\]\]>$/.exec(raw);
  return cdata ? cdata[1] : decodeEntities(raw);
}

function fields(xml: string, tag: string) {
  return [...xml.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => {
    const cdata = /^<!\[CDATA\[([\s\S]*)\]\]>$/.exec(m[1].trim());
    return cdata ? cdata[1] : decodeEntities(m[1].trim());
  });
}

function plainText(html: string) {
  return decodeEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/** Medium etiketlerinden sitedeki kategoriye; hiçbiri uymazsa "development". */
const categoryRules: [RegExp, BlogCategory][] = [
  [/\b(ai|artificial-intelligence|machine-learning|deep-learning|llm|gemini|yapay-zeka)\b/, "ai"],
  [/\b(cloud|data[\w-]*|firebase|bigquery|devops|google-cloud)\b/, "cloud"],
  [/\b(design|ux|ui|figma|tasarim)\b/, "design"],
  [/\b(community|events?|gdg|gdsc|topluluk)\b/, "community"],
];

function mapCategory(tags: string[]): BlogCategory {
  const text = tags.join(" ").toLowerCase();
  return categoryRules.find(([rule]) => rule.test(text))?.[1] ?? "development";
}

const TR_FOLD: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

/** "Google’ın Veri Analizi…" + Medium kimliği → "googlein-veri-analizi-…-df76ab06fe70" */
function makeSlug(title: string, link: string) {
  const id = /-([0-9a-f]{8,})(?:\?|$)/.exec(link)?.[1] ?? "";
  let base = title
    .toLocaleLowerCase("tr-TR")
    .replace(/['’]/g, "")
    .normalize("NFD")
    .replace(/[çğıöşü]/g, (c) => TR_FOLD[c] ?? c)
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  // Uzun başlıklar kelime ortasında değil, son tam kelimede kesilir.
  if (base.length > 60) base = base.slice(0, 61).replace(/-[^-]*$/, "");
  return [base, id].filter(Boolean).join("-");
}

function parseItem(item: string): MediumPost | undefined {
  const title = field(item, "title");
  const link = field(item, "link");
  const pubDate = field(item, "pubDate");
  let html = field(item, "content:encoded") ?? "";
  if (!title || !link || !pubDate || !html) return undefined;

  // Medium'un görüntülenme sayacı (1×1 görsel) atılır.
  html = html.replace(/<img[^>]+src="https:\/\/medium\.com\/_\/stat[^"]*"[^>]*>/g, "");
  // İlk görsel kapak olur; yazının içinde ikinci kez görünmesin diye gövdeden çıkarılır.
  const cover = /<img[^>]+src="([^"]+)"/.exec(html)?.[1];
  if (cover) {
    const figure = /<figure>(?:(?!<\/figure>)[\s\S])*?<img[^>]*>[\s\S]*?<\/figure>/.exec(html);
    html = figure ? html.replace(figure[0], "") : html.replace(/<img[^>]*>/, "");
  }

  const tags = fields(item, "category");
  const text = plainText(html);
  const creator = field(item, "dc:creator") ?? "";
  const excerpt = text.length > 180 ? `${text.slice(0, 180).replace(/\s+\S*$/, "")}…` : text;

  return {
    slug: makeSlug(title, link),
    locale: /[çğıöşüÇĞİÖŞÜ]/.test(title + text.slice(0, 400)) ? "tr" : "en",
    title,
    date: new Date(pubDate),
    // Kulübün kendi hesabı "Gdscdogus" adıyla gelir.
    author: /gdsc|gdg/i.test(creator) || !creator ? "GDG on Campus DOU" : creator,
    category: mapCategory(tags),
    tags: tags.slice(0, 4).map((tag) => tag.replace(/-/g, " ")),
    cover,
    excerpt: excerpt.replace(/[*_`]/g, ""),
    html,
    // ?source=rss… izleme parametresi atılır.
    externalUrl: link.split("?")[0],
  };
}

async function fetchFeed(account: string) {
  const res = await fetch(`https://medium.com/feed/${account}`, {
    headers: { Accept: "application/rss+xml, application/xml" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${account}: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map((m) => parseItem(m[1]))
    .filter((p) => p !== undefined);
}

export async function fetchMediumPosts(): Promise<MediumPost[]> {
  if (process.env.MEDIUM_POSTS === "off") return [];
  const results = await Promise.allSettled(siteConfig.mediumFeeds.map(fetchFeed));
  for (const r of results) {
    if (r.status === "rejected") {
      console.warn(`⚠ Medium yazıları alınamadı, bu hesap atlanıyor. (${String(r.reason)})`);
    }
  }
  return results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
}
