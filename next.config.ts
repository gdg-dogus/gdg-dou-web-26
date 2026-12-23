import fs from "node:fs";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { copiesDir, deviceSizes, imageSizes } from "./src/lib/image-copies";

// GitHub Pages'te proje sayfası alt yolda yayınlanır (ör. /gdg-dou-web-26).
// Deploy workflow'u bu değeri otomatik verir; özel alan adına geçince boş kalır.
const basePath = process.env.PAGES_BASE_PATH ?? "";

// Sitenin tam adresi (paylaşım görselleri, sitemap, takvim linkleri). Bunu da deploy workflow'u verir;
// yerelde boş kalır ve src/config/site.ts içindeki varsayılan kullanılır.
const siteUrl = process.env.PAGES_ORIGIN ? `${process.env.PAGES_ORIGIN}${basePath}` : "";

// Görsellerin küçük kopyaları (scripts/resize-images.ts). `pnpm dev` kopya üretmez, asıl dosyaları gösterir;
// yeni eklenen görsel böylece hemen görünür.
const isDev = process.env.NODE_ENV === "development";
const copiesFile = `public${copiesDir}/index.json`;
const imageCopies = !isDev && fs.existsSync(copiesFile) ? fs.readFileSync(copiesFile, "utf8") : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
    IMAGE_COPIES: imageCopies,
  },
  images: isDev
    ? { unoptimized: true }
    : { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes, imageSizes },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
