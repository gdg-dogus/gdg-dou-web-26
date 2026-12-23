import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// GitHub Pages'te proje sayfası alt yolda yayınlanır (ör. /gdg-dou-web-26).
// Deploy workflow'u bu değeri otomatik verir; özel alan adına geçince boş kalır.
const basePath = process.env.PAGES_BASE_PATH ?? "";

// Sitenin tam adresi (paylaşım görselleri, sitemap, takvim linkleri). Bunu da deploy workflow'u verir;
// yerelde boş kalır ve src/config/site.ts içindeki varsayılan kullanılır.
const siteUrl = process.env.PAGES_ORIGIN ? `${process.env.PAGES_ORIGIN}${basePath}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
  images: { unoptimized: true },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
