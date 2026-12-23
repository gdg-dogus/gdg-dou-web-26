import type { ShapeKind } from "@/components/shape-paths";
import type { EventCategory } from "./schema";

/**
 * Afişi olmayan etkinlikler için çizilen afişin kuralları (`EventPoster`). Zemin kategoriden gelir;
 * şekiller, renkleri, yerleri ve açıları etkinliğin `slug`'ından türetilir. Rastgele değildir:
 * aynı etkinlik her build'de ve her sayfada aynı afişi alır.
 */

type Palette = { ground: string; shapes: string[] };

const palettes: Record<EventCategory, Palette> = {
  summit: {
    ground: "bg-poster-blue text-white",
    shapes: ["fill-g-yellow", "fill-poster-blue-soft"],
  },
  tech_talk: {
    ground: "bg-poster-red text-white",
    shapes: ["fill-poster-red-soft", "fill-g-yellow"],
  },
  workshop: {
    ground: "bg-g-green text-neutral-900",
    shapes: ["fill-poster-green-soft", "fill-g-yellow", "fill-poster-green-deep"],
  },
  trip: {
    ground: "bg-g-yellow text-neutral-900",
    shapes: ["fill-g-red", "fill-white", "fill-g-blue"],
  },
  info_session: {
    ground: "bg-poster-paper text-neutral-900",
    shapes: ["fill-g-blue", "fill-g-red", "fill-g-yellow", "fill-g-green"],
  },
  design: {
    ground: "bg-g-green text-neutral-900",
    shapes: ["fill-poster-green-soft", "fill-g-yellow", "fill-poster-green-deep"],
  },
};

const kinds: ShapeKind[] = ["cookie", "clover", "flower", "square", "circle", "pill"];

type Spot = { x: number; size: number; bottom: number };

/**
 * Büyük ve küçük şeklin yeri; hepsi afiş genişliğinin yüzdesi. `x` şeklin ortası, `bottom` yazının
 * üstünden uzaklığı: şekiller yukarı ve yanlara taşar ama başlığın altına girmez.
 */
const layouts: [big: Spot, small: Spot][] = [
  [
    { x: 68, size: 92, bottom: 4 },
    { x: 19, size: 30, bottom: 0 },
  ],
  [
    { x: 30, size: 96, bottom: 4 },
    { x: 80, size: 34, bottom: 14 },
  ],
  [
    { x: 76, size: 86, bottom: 0 },
    { x: 22, size: 34, bottom: 44 },
  ],
  [
    { x: 50, size: 104, bottom: 8 },
    { x: 84, size: 28, bottom: 0 },
  ],
  [
    { x: 22, size: 86, bottom: 0 },
    { x: 76, size: 40, bottom: 34 },
  ],
];

/** Metinden 0–1 arası, hep aynı sırayla gelen sayılar üretir (FNV-1a + xorshift). */
function sequence(seed: string) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
  }
  const next = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return (hash >>> 0) / 4294967296;
  };
  // Benzer slug'lar (gdg-79657, gdg-79811) ilk sayılarda yakın çıkar; birkaç adım atlanır.
  for (let i = 0; i < 5; i++) next();
  return next;
}

export type PosterShape = Spot & { kind: ShapeKind; fill: string; rotate: number };

export function posterDesign(slug: string, category: EventCategory) {
  const next = sequence(`${slug}afis`);
  const pick = <T>(list: readonly T[]) => list[Math.floor(next() * list.length)];
  const { ground, shapes: fills } = palettes[category];

  const [big, small] = pick(layouts);
  const bigKind = pick(kinds);
  const smallKind = pick(kinds.filter((kind) => kind !== bigKind));
  const bigFill = pick(fills);
  const smallFill = pick(fills.filter((fill) => fill !== bigFill));
  // Köşeli şekiller çok dönünce dağınık duruyor; onlar daha az eğilir.
  const tilt = (kind: ShapeKind) => {
    const range = kind === "square" || kind === "pill" ? 24 : 50;
    return Math.round(next() * range - range / 2);
  };

  const shapes: PosterShape[] = [
    { ...big, kind: bigKind, fill: bigFill, rotate: tilt(bigKind) },
    { ...small, kind: smallKind, fill: smallFill, rotate: tilt(smallKind) },
  ];
  return { ground, shapes };
}
