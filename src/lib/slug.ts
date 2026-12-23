import { z } from "zod";

/**
 * Dosya adından gelen kısa ad (slug); sayfanın adresinde de kullanılır. Panel bunu başlıktan üretir:
 * küçük harf, rakam ve tire; başlıkta geçerse alt çizgi ve yaklaşık işareti.
 */
export const fileSlug = z
  .string()
  .regex(/^[a-z0-9_~-]+$/, "Dosya adı küçük harf, rakam ve tire içermeli");
