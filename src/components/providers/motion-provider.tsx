"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/**
 * `motion` (antes framer-motion) solo para lo que responde a una acción:
 * abrir el menú, el botón flotante, el modal de reels.
 * - LazyMotion + `m.*`: carga solo las animaciones básicas (mucho menos JS).
 *   `strict` hace fallar el build si alguien usa `motion.*` completo.
 * - reducedMotion="user": si la persona pidió menos movimiento en su
 *   sistema, las animaciones se saltean.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
