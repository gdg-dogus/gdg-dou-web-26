import type { PanInfo } from "motion/react";
import { type MouseEvent, useRef } from "react";

/** Parmak bu kadar milisaniye kıpırdamadan durup kalkarsa savurma sayılmaz. */
const HOLD = 80;

/**
 * Parmakla ya da fareyle yatay kaydırma. Dönen değerler bir `motion` öğesine yayılır; öğede
 * `touch-pan-y touch-pinch-zoom` sınıfları da olmalı ki dikey kaydırma tarayıcıda kalsın.
 * Hareket yatay başlamadıysa yok sayılır, kaydırma biterken altındaki linke tıklanmış olmaz.
 */
export function useSwipe({
  onStart,
  onMove,
  onEnd,
}: {
  onStart: () => void;
  /** Başlangıçtan bu yana yatay yol (piksel) */
  onMove: (distance: number) => void;
  /** Bırakma anındaki yatay hız (piksel/saniye) */
  onEnd: (velocity: number) => void;
}) {
  const active = useRef(false);
  const swiped = useRef(false);
  const lastMove = useRef(0);

  return {
    onPointerDownCapture: () => {
      swiped.current = false;
    },
    onPanStart: (_: PointerEvent, { offset }: PanInfo) => {
      active.current = Math.abs(offset.x) > Math.abs(offset.y);
      if (!active.current) return;
      swiped.current = true;
      onStart();
    },
    onPan: (_: PointerEvent, { offset }: PanInfo) => {
      if (!active.current) return;
      lastMove.current = performance.now();
      onMove(offset.x);
    },
    onPanEnd: (_: PointerEvent, { velocity }: PanInfo) => {
      if (!active.current) return;
      active.current = false;
      onEnd(performance.now() - lastMove.current > HOLD ? 0 : velocity.x);
    },
    onClickCapture: (e: MouseEvent) => {
      // detail 0: klavyeyle tıklama, kaydırmayla ilgisi yok.
      if (!swiped.current || e.detail === 0) return;
      e.preventDefault();
      e.stopPropagation();
    },
  };
}
