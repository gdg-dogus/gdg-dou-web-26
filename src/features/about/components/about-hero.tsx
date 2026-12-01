import { Code, Presentation, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { accents } from "@/components/accents";
import { CountUp } from "@/components/shapes";
import { cn } from "@/lib/utils";
import { HeroGlyph } from "./hero-glyph";

export type AboutStats = { members: number; events: number; teams: number; crew: number };

/** Cümledeki üç fiilin önündeki şekiller; "Biz kimiz?" kartlarıyla aynı şekil, ikon ve renk. */
const glyphs = {
  learn: { kind: "cookie", icon: Presentation, accent: accents[0] },
  share: { kind: "clover", icon: Users, accent: accents[1] },
  build: { kind: "flower", icon: Code, accent: accents[2] },
} as const;

const bars = ["bg-g-blue", "bg-g-red", "bg-g-yellow", "bg-g-green"] as const;

/**
 * Hakkımızda sayfasının başlığı. Diğer sayfalardaki "metin + şekil kümesi" düzeni yerine
 * tek bir büyük cümle: fiillerin önünde Google şekilleri kelime gibi durur. Altında sayaç şeridi.
 */
export function AboutHero({ stats }: { stats: AboutStats }) {
  const t = useTranslations("about");
  const counters = [
    { key: "members", value: stats.members, plus: true },
    { key: "events", value: stats.events, plus: false },
    { key: "teams", value: stats.teams, plus: false },
    { key: "crew", value: stats.crew, plus: false },
  ] as const;

  const glyph = (key: keyof typeof glyphs, index: number) => () => {
    const { kind, icon: Icon, accent } = glyphs[key];
    return (
      <HeroGlyph kind={kind} shape={accent.shape} index={index}>
        <Icon
          aria-hidden
          strokeWidth={2.4}
          className={cn("absolute inset-0 m-auto size-[0.42em]", accent.on)}
        />
      </HeroGlyph>
    );
  };

  return (
    <header className="pt-10 pb-6 sm:pt-16">
      <p className="font-medium text-primary text-sm">{t("title")}</p>
      <h1 className="mt-4 max-w-5xl text-display [font-variation-settings:'ROND'_100]">
        {t.rich("statement", {
          learn: glyph("learn", 0),
          share: glyph("share", 1),
          build: glyph("build", 2),
        })}
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted-foreground">{t("intro")}</p>

      <dl className="mt-14 grid grid-cols-2 border-y sm:grid-cols-4">
        {counters.map(({ key, value, plus }, i) => (
          <div
            key={key}
            className={cn(
              "flex flex-col-reverse py-6 pr-4",
              i % 2 === 1 ? "border-l pl-5" : "pl-0",
              i >= 2 && "border-t sm:border-t-0",
              i === 2 && "sm:border-l sm:pl-5",
            )}
          >
            <dt className="mt-1 text-muted-foreground text-sm">{t(`stats.${key}`)}</dt>
            <dd className="font-medium text-5xl tabular-nums [font-variation-settings:'ROND'_100]">
              {/* Renk rakamda değil çizgide: sarı yazı açık zeminde okunmuyor. */}
              <span aria-hidden className={cn("mb-4 block h-1.5 w-8 rounded-full", bars[i])} />
              <CountUp value={value} />
              {plus ? "+" : null}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
