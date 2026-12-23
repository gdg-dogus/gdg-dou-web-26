/**
 * `pnpm build` öncesinde çalışır: Next.js'in sakladığı GDG Community ve Medium yanıtlarını siler.
 *
 * Next.js build sırasındaki `fetch` yanıtlarını bir yıl saklar; silinmezse yerel build eski
 * etkinlikleri gösterir. Kısa `revalidate` süresi yetmiyor: süresi dolan yanıt ilk build'de yine
 * kullanılıyor, yenisi arka planda alınıyor.
 */
import fs from "node:fs";
import path from "node:path";

fs.rmSync(path.join(process.cwd(), ".next", "cache", "fetch-cache"), {
  recursive: true,
  force: true,
});
