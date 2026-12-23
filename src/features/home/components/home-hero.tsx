"use client";

import { ArrowDown } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalAnchor } from "@/components/external-anchor";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { DotField } from "./dot-field";

/** Yazılan kelimelerin renkleri sırayla döner. Sarı, beyaz zeminde kahverengiye döndüğü için yok. */
const wordColors = ["text-g-blue-ink", "text-g-red-ink", "text-g-green-ink"] as const;

/**
 * Ana sayfanın açılışı: renkli noktalar uçuşup GDG logosundaki iki parantezi çizer (`DotField`),
 * aralarında "birlikte öğreniyoruz / üretiyoruz / …" yazılıp silinir.
 * Sunucu HTML'inde ilk kelime tam yazılıdır; hareket azaltma açıksa öyle kalır.
 */
export function HomeHero() {
  const t = useTranslations("home.hero");
  const text = useRef<HTMLDivElement>(null);

  return (
    // Sayfa genişliğini aşıp ekranın iki kenarına kadar uzanır (body'deki overflow-x-clip yatay kaydırmayı önler).
    // svh: telefonda adres çubuğu gizlenince bölümün boyu değişmesin, noktalar yeniden dizilmesin.
    <section className="relative isolate left-1/2 flex min-h-[min(calc(100svh-4rem),56rem)] w-screen -translate-x-1/2 flex-col items-center justify-center overflow-hidden px-4 py-20">
      <h1 className="sr-only">{t("title")}</h1>
      <DotField around={text} />

      <div aria-hidden>
        <div ref={text} className="w-fit">
          <p className="text-base text-muted-foreground sm:text-xl">{t("kicker")}</p>
          <p className="mt-1 text-[2.4rem] leading-[1.04] tracking-[-0.035em] [font-variation-settings:'ROND'_100] sm:text-display">
            {t("lead")}
            <br />
            <TypedWord />
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/events">{t("primary")}</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <ExternalAnchor href={siteConfig.socials.whatsapp}>{t("secondary")}</ExternalAnchor>
        </Button>
      </div>

      <a
        href="#next"
        aria-label={t("scroll")}
        className="absolute bottom-6 rounded-full p-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowDown className="size-5 animate-float [--float-by:6px] [animation-duration:2s]" />
      </a>
    </section>
  );
}

/** Yazılıp silinen kelime. Ayrı bileşen: her harfte bütün hero değil sadece burası çizilir. */
function TypedWord() {
  const t = useTranslations("home.hero");
  const words = useMemo(() => t.raw("words") as string[], [t]);
  const reduce = useReducedMotion();
  const box = useRef<HTMLSpanElement>(null);
  const inView = useInView(box, { initial: true });
  const { index, length } = useTypedWord(words, !reduce && inView);

  return (
    <span ref={box} className="inline-grid">
      {words.map((word) => (
        <span key={word} className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <span className={cn("col-start-1 row-start-1", wordColors[index % wordColors.length])}>
        {words[index].slice(0, length)}
        <span className="ml-1 inline-block h-[0.82em] w-[0.07em] translate-y-[0.08em] animate-pulse bg-current motion-reduce:hidden" />
      </span>
    </span>
  );
}

/** Kelimeleri harf harf yazıp silen sayaç. İlk kelime tam yazılı başlar; durunca kaldığı yerden sürer. */
function useTypedWord(words: string[], enabled: boolean) {
  const [state, setState] = useState({ index: 0, length: words[0]?.length ?? 0 });
  const last = useRef({ ...state, deleting: true });

  useEffect(() => {
    if (!enabled || words.length < 2) return;
    let { index, length, deleting } = last.current;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (deleting) {
        if (length > 0) {
          length -= 1;
          timer = setTimeout(step, 40);
        } else {
          deleting = false;
          index = (index + 1) % words.length;
          timer = setTimeout(step, 250);
        }
      } else if (length < words[index].length) {
        length += 1;
        timer = setTimeout(step, 85);
      } else {
        deleting = true;
        timer = setTimeout(step, 2200);
      }
      last.current = { index, length, deleting };
      setState({ index, length });
    };

    timer = setTimeout(step, length === words[index].length ? 2800 : 250);
    return () => clearTimeout(timer);
  }, [words, enabled]);

  return state;
}
