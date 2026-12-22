import { useFormatter } from "next-intl";
import { Shape } from "@/components/shapes";
import { cn } from "@/lib/utils";
import { posterDesign } from "../poster";
import type { EventCategory } from "../schema";

/** Uzun başlıklar afişe sığsın diye küçülür; yine de sığmazsa altıncı satırda kesilir. */
function titleSize(title: string) {
  if (title.length > 60) return "text-[7.2cqw]";
  if (title.length > 30) return "text-[9.4cqw]";
  return "text-[12cqw]";
}

/**
 * Yüklenmiş afişi olmayan etkinliğin afişi: kategori renginde zemin, etkinliğe özel iki şekil,
 * başlık ve tarih. İçinde durduğu `relative` kutuyu doldurur; ölçüler kutunun genişliğine bağlı
 * (`cqw`) olduğu için her boyutta aynı görünür. `plain` küçük görsellerde yazıyı kaldırır.
 * Bilgiler afişin yanında zaten yazdığı için ekran okuyuculardan gizlidir.
 */
export function EventPoster({
  event,
  plain,
}: {
  event: { slug: string; category: EventCategory; title: string; date: string };
  plain?: boolean;
}) {
  const format = useFormatter();
  const { ground, shapes } = posterDesign(event.slug, event.category);

  return (
    <div aria-hidden className="@container absolute inset-0">
      <div className={cn("flex size-full flex-col overflow-hidden", ground)}>
        <div className="relative flex-1">
          {shapes.map((shape) => (
            <div
              key={shape.kind}
              className="absolute"
              style={{
                left: `${shape.x - shape.size / 2}cqw`,
                bottom: `${shape.bottom + shape.size * 0.04}cqw`,
                width: `${shape.size}cqw`,
                height: `${shape.size}cqw`,
                rotate: `${shape.rotate}deg`,
              }}
            >
              <Shape kind={shape.kind} className={cn("size-full", shape.fill)} />
            </div>
          ))}
        </div>
        {plain ? null : (
          <div className="relative px-[7cqw] pt-[3cqw] pb-[7cqw]">
            <p
              className={cn(
                // Boyut önce gelmeli: tailwind-merge sonradan gelen boyutta satır yüksekliğini siler.
                titleSize(event.title),
                "wrap-anywhere line-clamp-6 text-balance leading-[1.04] tracking-[-0.03em] [font-variation-settings:'ROND'_100]",
              )}
            >
              {/* "Bit To Byte - Flutter" afişte iki satır olur, tire satır sonunda kalmaz. */}
              {event.title.split(" - ").map((line) => (
                <span key={line} className="block">
                  {line.trim()}
                </span>
              ))}
            </p>
            <p className="mt-[3.5cqw] font-medium text-[6.2cqw] leading-normal">
              {format.dateTime(new Date(`${event.date}T12:00:00+03:00`), {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
