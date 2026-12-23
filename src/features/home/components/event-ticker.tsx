"use client";

import { type AnimationPlaybackControls, animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { categoryStyles } from "@/features/events/category";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useSwipe } from "../use-swipe";
import type { FlowEvent } from "./event-coverflow";

/** Akış hızı (piksel/saniye) */
const SPEED = 40;

/**
 * Bütün etkinliklerin adları, renkli kategori noktasıyla sonsuz akar. Üzerine gelince ya da durdur
 * düğmesiyle durur, parmakla ileri geri kaydırılır. Akışı tarayıcının kendi animasyonu yürütür;
 * böylece kendi kendine akarken JavaScript çalışmaz.
 */
export function EventTicker({ events, stopped }: { events: FlowEvent[]; stopped: boolean }) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const flow = useRef<Animation | null>(null);
  const fling = useRef<AnimationPlaybackControls | null>(null);
  // Listenin solundan kaç piksel geçildi; sadece elle kaydırırken kullanılır.
  const passed = useRef(0);
  const start = useRef(0);
  const [hovered, setHovered] = useState(false);
  // Dikişsiz döngü için liste iki kez yazılır. Sunucu ve tarayıcı aynı HTML'i üretsin diye
  // hareket azaltma açıkken de öyle kalır; o durumda sadece akmaz, elle kaydırılır.
  const items = [...events, ...events];

  useEffect(() => {
    const el = track.current;
    if (!el || reduce) return;
    const animation = el.animate(
      { transform: ["translateX(0)", "translateX(-50%)"] },
      { duration: (el.offsetWidth / 2 / SPEED) * 1000, iterations: Number.POSITIVE_INFINITY },
    );
    flow.current = animation;
    return () => {
      fling.current?.stop();
      animation.cancel();
      flow.current = null;
    };
  }, [reduce]);

  // Birden durmasın, yavaşlayarak dursun.
  useEffect(() => {
    const animation = flow.current;
    const rate = hovered || stopped ? 0 : 1;
    if (!animation || reduce || animation.playbackRate === rate) return;
    const ramp = animate(animation.playbackRate, rate, {
      duration: 0.4,
      ease: "linear",
      onUpdate: (value) => animation.updatePlaybackRate(value),
    });
    return () => ramp.stop();
  }, [hovered, stopped, reduce]);

  const duration = () => Number(flow.current?.effect?.getTiming().duration ?? 0);
  const half = () => (track.current?.offsetWidth ?? 0) / 2;
  const moveTo = (px: number) => {
    const width = half();
    if (!flow.current || width === 0) return;
    passed.current = px;
    flow.current.currentTime = ((((px % width) + width) % width) / width) * duration();
  };

  const swipe = useSwipe({
    onStart: () => {
      if (!flow.current) return;
      fling.current?.stop();
      flow.current.pause();
      const progress = (Number(flow.current.currentTime ?? 0) / duration()) % 1;
      start.current = progress * half();
    },
    onMove: (distance) => moveTo(start.current - distance),
    onEnd: (velocity) => {
      // Parmak kalkınca aynı hızla devam edip yavaşlar, sonra kendi akışına döner.
      const seconds = 0.9;
      fling.current = animate(passed.current, passed.current - (velocity * seconds) / 3, {
        duration: velocity === 0 ? 0 : seconds,
        ease: (t) => 1 - (1 - t) ** 3,
        onUpdate: moveTo,
        onComplete: () => flow.current?.play(),
      });
    },
  });

  return (
    <motion.div
      {...swipe}
      className="mt-14 touch-pan-y touch-pinch-zoom select-none overflow-hidden border-y py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:touch-auto motion-reduce:overflow-x-auto"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <ul ref={track} className="flex w-max">
        {items.map((event, i) => {
          const copy = i >= events.length;
          return (
            <li key={`${event.slug}-${copy ? "b" : "a"}`} aria-hidden={copy || undefined}>
              <Link
                href={`/events/${event.slug}`}
                tabIndex={copy ? -1 : undefined}
                draggable={false}
                className="flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    categoryStyles[event.category].fill,
                  )}
                />
                {event.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
