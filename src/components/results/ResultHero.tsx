"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CardType } from "@/types/quiz";

interface ResultHeroProps {
  totalScore: number;
  cardType: CardType;
}

/** Animates a number from 0 to target with ease-out cubic. Starts after `delay` ms. */
function useCountUp(target: number, durationMs = 1400, delayMs = 400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    let startTs = 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(id);
    }

    const tick = (now: number) => {
      if (!startTs) startTs = now;
      const elapsed = now - startTs;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target, durationMs, delayMs]);

  return value;
}

export function ResultHero({ totalScore, cardType }: ResultHeroProps) {
  const animatedScore = useCountUp(totalScore);

  return (
    <section className="text-center max-w-md mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-[11px] sm:text-xs uppercase tracking-widest text-muted"
      >
        Frente al Mundial 2026
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 180, damping: 18 }}
        className="font-display font-extrabold leading-none tabular-nums mt-4 text-[120px] min-[375px]:text-[150px] sm:text-[180px]"
        style={{ color: cardType.gradientFrom }}
      >
        {animatedScore}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-[10px] uppercase tracking-[0.2em] text-muted/70 mt-2 font-display font-bold"
      >
        de 100 puntos
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mt-6"
      >
        {cardType.name}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="text-sm sm:text-base text-muted max-w-85 mx-auto leading-snug text-balance mt-2"
      >
        {cardType.tagline}
      </motion.p>
    </section>
  );
}
