"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";
import { Shape, type ShapeKind } from "@/components/shapes";
import { cn } from "@/lib/utils";

/**
 * Başlık cümlesinin içinde, kelime gibi duran şekil + ikon. Yazı boyutuna göre ölçeklenir (em).
 * Sayfa açılınca sırayla yaylanarak belirir; üzerine gelince döner.
 */
export function HeroGlyph({
  kind,
  children,
  shape,
  index,
}: {
  kind: ShapeKind;
  /** Şeklin ortasındaki ikon; boyutu ve rengi burada verilir. */
  children: ReactNode;
  /** Şekil dolgusu, ör. `fill-g-blue` */
  shape: string;
  index: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        aria-hidden
        className="relative mx-[0.06em] inline-block size-[0.8em] align-[-0.06em]"
        initial={{ scale: 0, rotate: -60 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{
          rotate: 120,
          scale: 1.08,
          transition: { type: "spring", stiffness: 200, damping: 12 },
        }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 + index * 0.18 }}
      >
        <Shape kind={kind} className={cn("size-full", shape)} />
        {children}
      </motion.span>
    </MotionConfig>
  );
}
