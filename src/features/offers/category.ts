import { Cloud, Code, Heart, ListChecks, type LucideIcon, Palette, Sparkles } from "lucide-react";
import type { OfferCategory } from "./schema";

/**
 * Teklif kategorilerinin renkleri; etkinlik kategorileri gibi Google'ın dört rengini kullanır.
 * Renkler globals.css'teki --g-* değişkenlerinden gelir.
 */
export const offerCategoryStyles: Record<
  OfferCategory,
  { fill: string; ring: string; text: string; soft: string; icon: LucideIcon }
> = {
  developer_tools: {
    fill: "bg-g-blue",
    ring: "border-g-blue",
    text: "text-g-blue-ink",
    soft: "bg-g-blue/10",
    icon: Code,
  },
  design: {
    fill: "bg-g-red",
    ring: "border-g-red",
    text: "text-g-red-ink",
    soft: "bg-g-red/10",
    icon: Palette,
  },
  productivity: {
    fill: "bg-g-yellow",
    ring: "border-g-yellow",
    text: "text-g-yellow-ink",
    soft: "bg-g-yellow/10",
    icon: ListChecks,
  },
  cloud: {
    fill: "bg-g-green",
    ring: "border-g-green",
    text: "text-g-green-ink",
    soft: "bg-g-green/10",
    icon: Cloud,
  },
  lifestyle: {
    fill: "bg-muted-foreground",
    ring: "border-muted-foreground",
    text: "text-muted-foreground",
    soft: "bg-muted",
    icon: Heart,
  },
  // Google'ın dört rengi beşten fazla kategoriye yetmiyor; ikon farkı ayırt ettiriyor.
  ai: {
    fill: "bg-g-blue",
    ring: "border-g-blue",
    text: "text-g-blue-ink",
    soft: "bg-g-blue/10",
    icon: Sparkles,
  },
};
