// "use client" olmayan ayrı dosya: şekil yolları server bileşenlerinde de kullanılabilsin diye
// (ör. görselleri şekle kırpan shape-clip.tsx).

/**
 * Material 3'ün yuvarlak şekilleri (cookie, clover, flower...). Kutupsal bir eğriden üretilir:
 * yarıçap, açıya göre `points` kez dalgalanır. Hepsi 100×100'lük kutuya sığar.
 */
function polarPath(points: number, depth: number) {
  const steps = 180;
  const coords = Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    const r = 50 - 50 * depth * ((1 - Math.cos(points * t)) / 2);
    return `${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`;
  });
  return `M${coords.join("L")}Z`;
}

export const shapePaths = {
  cookie: polarPath(9, 0.12),
  clover: polarPath(4, 0.32),
  flower: polarPath(6, 0.22),
  circle: "M50 0a50 50 0 1 1 0 100a50 50 0 1 1 0-100Z",
  square:
    "M28 0h44a28 28 0 0 1 28 28v44a28 28 0 0 1-28 28H28A28 28 0 0 1 0 72V28A28 28 0 0 1 28 0Z",
  pill: "M25 22h50a28 28 0 0 1 0 56H25a28 28 0 0 1 0-56Z",
} as const;

export type ShapeKind = keyof typeof shapePaths;
