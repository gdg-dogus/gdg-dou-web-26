import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

/** Tailwind sınıflarını birleştirir; çakışan sınıflarda sonuncusu kazanır. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * `public/` altındaki bir dosyanın yolunu döndürür.
 * GitHub Pages alt yolda (ör. /gdg-dou-web-26) yayınlandığında `basePath` ekler.
 * Görsellerde `src="/images/..."` yerine her zaman `asset("/images/...")` kullanın.
 */
export function asset(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/**
 * Sayfa ya da `public/` dosyasının site dışında da çalışan tam adresi: paylaşım görselleri,
 * takvim linkleri, sitemap ve yapısal veri için. `path` alt yolu (`basePath`) içermemeli.
 */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path}`;
}

/** "Ada Nur Örnek" → "AN": avatarlarda fotoğraf yoksa gösterilen baş harfler. */
export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("tr")
    .slice(0, 2);
}
