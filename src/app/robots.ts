import type { MetadataRoute } from "next";
import { absoluteUrl, asset } from "@/lib/utils";

export const dynamic = "force-static";

/**
 * Arama motorları robots.txt'yi sadece alan adının kökünde arar. Site GitHub Pages'te alt yoldayken
 * bu dosya okunmaz (sitemap Search Console'dan elle eklenir); özel alan adına geçince devreye girer.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: asset("/admin/") },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
