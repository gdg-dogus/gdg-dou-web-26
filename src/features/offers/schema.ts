import { z } from "zod";
import { localizedList, localizedString } from "@/lib/localized";
import { fileSlug } from "@/lib/slug";

export const offerCategories = [
  "developer_tools",
  "productivity",
  "design",
  "cloud",
  "lifestyle",
  "ai",
] as const;
export type OfferCategory = (typeof offerCategories)[number];

/** content/offers/<id>.json */
export const offerSchema = z
  .object({
    /** Dosya adından gelir, dosyanın içine yazılmaz. */
    id: fileSlug,
    name: z.string().trim().min(1),
    category: z.enum(offerCategories),
    url: z.url(),
    logo: z.string(),
    /** Koyu temada farklı logo gerekiyorsa */
    logoDark: z.string().optional(),
    order: z.number().int().default(100),
    summary: localizedString,
    description: localizedString,
    /** Kartta öne çıkan kısa uyarı: son tarih, şart, sınır gibi. Ziyaretçiye yazılır. */
    note: localizedString.optional(),
    /** Teklifi almak için adımlar */
    steps: localizedList,
    tags: localizedList.optional(),
  })
  .strict();

export type Offer = z.infer<typeof offerSchema>;
