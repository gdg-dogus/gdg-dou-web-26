"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  animate,
  type MotionValue,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { categoryStyles } from "@/features/events/category";
import type { EventCategory } from "@/features/events/schema";
import { Link } from "@/i18n/navigation";
import { asset, cn } from "@/lib/utils";
import { useSwipe } from "../use-swipe";
import { EventTicker } from "./event-ticker";

export type FlowEvent = {
  slug: string;
  title: string;
  category: EventCategory;
  /** Sunucuda biçimlenmiş tarih ("20 Ekim 2026") */
  dateLabel: string;
  image?: string;
};

const INTERVAL = 3500;

const wrap = (n: number, count: number) => ((n % count) + count) % count;

/**
 * "Bugüne kadar yaptıklarımız": afişler 3B bir kapak akışında sırayla öne çıkar, yanında
 * bilgisi durur. Parmakla ya da fareyle kaydırılır. Afişi olmayan etkinlikler altta isim olarak
 * akar; böylece görsel tekrar etmez. Üzerine gelince ya da klavyeyle odaklanınca akış geçici
 * olarak, durdur düğmesiyle kalıcı olarak durur. Hareket azaltma açıksa kendiliğinden ilerlemez.
 */
export function EventCoverflow({ posters, all }: { posters: FlowEvent[]; all: FlowEvent[] }) {
  const t = useTranslations("home.posters");
  const tc = useTranslations("common.categories");
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const count = posters.length;

  // Akışın yeri: 0 ilk afiş, 1 ikinci… Kaydırırken ara değerler alır ve hiç başa sarmaz, böylece
  // son afişten ilkine de aynı yönde geçilir. Kartlar bunu React'i yeniden çizmeden izler.
  const position = useMotionValue(0);
  const goal = useRef(0);
  const start = useRef(0);
  const [index, setIndex] = useState(0);
  const current = wrap(index, count);
  useMotionValueEvent(position, "change", (value) => setIndex(Math.round(value)));

  // `paused` fare ya da odak üzerindeyken geçici, `stopped` düğmeyle durdurulunca kalıcı.
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [swiping, setSwiping] = useState(false);

  const goTo = (next: number, velocity?: number) => {
    goal.current = next;
    if (reduce) position.jump(next);
    else if (velocity === undefined)
      animate(position, next, { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] });
    else animate(position, next, { type: "spring", stiffness: 260, damping: 32, velocity });
  };

  useEffect(() => {
    if (reduce || paused || stopped || swiping || !inView || count < 2) return;
    const timer = setTimeout(() => {
      goal.current = index + 1;
      animate(position, index + 1, { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] });
    }, INTERVAL);
    return () => clearTimeout(timer);
  }, [reduce, paused, stopped, swiping, inView, count, index, position]);

  /** Bir afiş ilerlemek için gereken yol: kart genişliğinin dörtte üçü. */
  const step = () => ((stage.current?.firstElementChild as HTMLElement)?.offsetWidth || 192) * 0.75;
  const swipe = useSwipe({
    onStart: () => {
      position.stop();
      start.current = position.get();
      setSwiping(true);
    },
    onMove: (distance) => {
      if (count > 1) position.set(start.current - distance / step());
    },
    onEnd: (velocity) => {
      setSwiping(false);
      if (count < 2) return;
      // Kısa ama hızlı bir savurma da sonraki afişe geçirir.
      const speed = -velocity / step();
      const push = Math.max(-0.4, Math.min(0.4, speed * 0.2));
      goTo(Math.round(position.get() + push), speed);
    },
  });

  if (count === 0) return null;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: sadece otomatik ilerlemeyi durdurur
    <div
      ref={root}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
      // Telefonda düğmeye dokunmak da odak verir; akış sadece klavye odağında dursun.
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setPaused(true);
      }}
      onBlur={() => setPaused(false)}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-6">
        <motion.div
          ref={stage}
          {...swipe}
          className="relative h-80 cursor-grab max-sm:-mx-4 touch-pan-y touch-pinch-zoom select-none overflow-x-clip [perspective:1100px] active:cursor-grabbing sm:h-[27rem]"
        >
          {posters.map((poster, i) => (
            <PosterCard
              key={poster.slug}
              poster={poster}
              i={i}
              count={count}
              position={position}
              front={i === current}
              label={t("open", { title: poster.title })}
              onSelect={() => {
                // En kısa yönden git.
                const ahead = wrap(i - index, count);
                goTo(index + (ahead > count / 2 ? ahead - count : ahead));
              }}
            />
          ))}
        </motion.div>

        <div>
          {/* Bütün bilgiler üst üste durur, sadece öndeki görünür: yükseklik en uzun başlığa göre
              sabit kalır, afiş değiştikçe sayfanın altı zıplamaz. */}
          <div className="grid">
            {posters.map((poster, i) => {
              const style = categoryStyles[poster.category];
              return (
                <div
                  key={poster.slug}
                  className={cn("col-start-1 row-start-1", i !== current && "invisible")}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium text-sm",
                      style.soft,
                    )}
                  >
                    <span className={cn("size-2 rounded-full", style.fill)} />
                    {tc(poster.category)}
                  </span>
                  <h3 className="mt-4 text-headline">{poster.title}</h3>
                  <p className="mt-2 text-muted-foreground">{poster.dateLabel}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={`/events/${posters[current].slug}`}>
                {t("details")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="size-10 rounded-full"
              aria-label={t("prev")}
              onClick={() => goTo(goal.current - 1)}
            >
              <ChevronLeft aria-hidden />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="size-10 rounded-full"
              aria-label={t("next")}
              onClick={() => goTo(goal.current + 1)}
            >
              <ChevronRight aria-hidden />
            </Button>
            {/* Hareket azaltma açıkken zaten akmadığı için düğme gizli. */}
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="size-10 rounded-full motion-reduce:hidden"
              aria-label={t(stopped ? "play" : "pause")}
              onClick={() => {
                setStopped(!stopped);
                // Başlatınca fare hâlâ üzerinde olsa da hemen aksın.
                if (stopped) setPaused(false);
              }}
            >
              {stopped ? <Play aria-hidden /> : <Pause aria-hidden />}
            </Button>
          </div>

          <div aria-hidden className="mt-8 flex gap-1.5">
            {posters.map((poster, i) => (
              <span
                key={poster.slug}
                className={cn(
                  "h-2 rounded-full transition-[width,background-color] duration-500",
                  i === current ? "w-7 bg-primary" : "w-2 bg-foreground/20",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <EventTicker events={all} stopped={stopped} />
    </div>
  );
}

/** Akıştaki tek afiş. Yeri, karartması ve görünürlüğü doğrudan `position` değerinden hesaplanır. */
function PosterCard({
  poster,
  i,
  count,
  position,
  front,
  label,
  onSelect,
}: {
  poster: FlowEvent;
  i: number;
  count: number;
  position: MotionValue<number>;
  front: boolean;
  label: string;
  onSelect: () => void;
}) {
  // Öndeki afişe uzaklık: solda eksi, sağda artı, ortada 0.
  const offset = useTransform(position, (p) => wrap(i - p + count / 2, count) - count / 2);
  const transform = useTransform(
    offset,
    (o) =>
      `translate(-50%, -50%) translateX(${o * 50}%) translateZ(${-Math.abs(o) * 160}px) rotateY(${-o * 32}deg)`,
  );
  const zIndex = useTransform(offset, (o) => 10 - Math.round(Math.abs(o)));
  // Kart görünmezken öbür uca geçer; en fazla iki yanda ikişer afiş görünür.
  const edge = Math.min(3, count / 2);
  const opacity = useTransform(offset, (o) =>
    count === 1 ? 1 : Math.max(0, Math.min(1, (edge - Math.abs(o)) * 2)),
  );
  const visibility = useTransform(opacity, (o) => (o === 0 ? "hidden" : "visible"));
  // Karartma `filter` yerine siyah bir katman: telefonda çok daha ucuz.
  const shade = useTransform(offset, (o) => Math.min(1, Math.abs(o)) * 0.45);

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-48 sm:w-60"
      style={{ transform, zIndex, opacity, visibility }}
    >
      <Link
        href={`/events/${poster.slug}`}
        aria-label={label}
        aria-hidden={!front || undefined}
        tabIndex={front ? undefined : -1}
        draggable={false}
        onClick={(e) => {
          if (front) return;
          // Arkadaki afişe dokunmak sayfayı açmaz, onu öne getirir.
          e.preventDefault();
          onSelect();
        }}
        className="block rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-ring"
      >
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-muted shadow-2xl">
          <Image
            src={asset(poster.image ?? "")}
            alt=""
            fill
            sizes="(min-width: 640px) 15rem, 12rem"
            draggable={false}
            className="object-cover"
          />
          <motion.span className="absolute inset-0 bg-black" style={{ opacity: shade }} />
        </div>
      </Link>
    </motion.div>
  );
}
