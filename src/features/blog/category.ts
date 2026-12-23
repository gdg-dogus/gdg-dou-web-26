import { Cloud, Code, type LucideIcon, Palette, Sparkles, Users } from "lucide-react";
import type { ShapeKind } from "@/components/shape-paths";
import type { BlogCategory } from "./schema";

/**
 * Her blog kategorisinin şekli, rengi ve ikonu. Kapakların köşesindeki rozet, kategori etiketi
 * ve filtre düğmeleri bunları kullanır.
 * `fill` şekil dolgusu, `on` o rengin üstündeki ikon rengi, `text` açık/koyu zemindeki ikon rengi.
 */
export const blogCategoryStyles: Record<
  BlogCategory,
  {
    shape: ShapeKind;
    icon: LucideIcon;
    fill: string;
    on: string;
    text: string;
    soft: string;
    ring: string;
  }
> = {
  ai: {
    shape: "cookie",
    icon: Sparkles,
    fill: "fill-g-blue",
    on: "text-white",
    text: "text-g-blue-ink",
    soft: "bg-g-blue/10",
    ring: "border-g-blue",
  },
  cloud: {
    shape: "clover",
    icon: Cloud,
    fill: "fill-g-green",
    on: "text-white",
    text: "text-g-green-ink",
    soft: "bg-g-green/10",
    ring: "border-g-green",
  },
  development: {
    shape: "flower",
    icon: Code,
    fill: "fill-g-red",
    on: "text-white",
    text: "text-g-red-ink",
    soft: "bg-g-red/10",
    ring: "border-g-red",
  },
  design: {
    shape: "square",
    icon: Palette,
    fill: "fill-g-yellow",
    on: "text-neutral-900",
    text: "text-g-yellow-ink",
    soft: "bg-g-yellow/10",
    ring: "border-g-yellow",
  },
  community: {
    shape: "circle",
    icon: Users,
    fill: "fill-g-blue",
    on: "text-white",
    text: "text-g-blue-ink",
    soft: "bg-g-blue/10",
    ring: "border-g-blue",
  },
};
