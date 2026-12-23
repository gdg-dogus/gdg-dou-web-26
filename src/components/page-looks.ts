import type { ShapeKind } from "@/components/shape-paths";
import type { navItems } from "@/config/site";

export type PageKey = "home" | (typeof navItems)[number]["key"];

/** Her sayfanın şekli ve rengi; mobil menü ve Hakkımızda'daki sayfa listesi kullanır. */
export const pageLooks: Record<PageKey, { shape: ShapeKind; fill: string }> = {
  home: { shape: "flower", fill: "fill-g-blue" },
  events: { shape: "cookie", fill: "fill-g-red" },
  team: { shape: "clover", fill: "fill-g-green" },
  projects: { shape: "square", fill: "fill-g-yellow" },
  blog: { shape: "circle", fill: "fill-g-blue" },
  offers: { shape: "flower", fill: "fill-g-red" },
  about: { shape: "square", fill: "fill-g-green" },
};
