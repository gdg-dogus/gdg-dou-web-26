"use client";

import { copyPath, type ImageCopies } from "./image-copies";
import { asset } from "./utils";

// Listeyi next.config.ts build sırasında buraya gömer.
const copies: ImageCopies = JSON.parse(process.env.IMAGE_COPIES || "{}");
const basePath = asset("");

/** Yazılardaki adresler kodlanmış (`%20`) gelebilir; listede dosyanın gerçek adı yazar. */
function fileName(path: string) {
  try {
    return decodeURI(path).normalize("NFC");
  } catch {
    return path;
  }
}

/**
 * `next/image` her genişlik için bunu çağırır ve srcset'i oluşturur (next.config.ts → `loaderFile`).
 * Yeterince geniş bir kopya yoksa (SVG, uzak adres, kaynağı zaten küçük görsel) asıl dosyayı verir.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.startsWith(`${basePath}/images/`)) {
    const path = fileName(src.slice(basePath.length));
    if (width <= (copies[path] ?? 0)) return encodeURI(asset(copyPath(path, width)));
  }
  // srcset'te adresler boşlukla ayrılır; dosya adındaki boşluk adresi bölmesin.
  return src.replace(/\s/g, "%20");
}
