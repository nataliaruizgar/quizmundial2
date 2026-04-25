"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { AttributeScore, CardType, BusinessCategory } from "@/types/quiz";

interface PlayerCardProps {
  totalScore: number;
  attributes: AttributeScore[];
  cardType: CardType;
  businessCategory: BusinessCategory;
}

const categoryLabels: Record<BusinessCategory, string> = {
  physical_products: "Productos Físicos",
  food_beverage: "Alimentos y Bebidas",
  health_wellness: "Salud y Bienestar",
  digital: "Servicios Digitales",
};

const categoryPositionCode: Record<BusinessCategory, string> = {
  physical_products: "PR",
  food_beverage: "FB",
  health_wellness: "SB",
  digital: "DG",
};

const categoryShortLabel: Record<BusinessCategory, string> = {
  physical_products: "Productos",
  food_beverage: "Alimentos",
  health_wellness: "Bienestar",
  digital: "Digital",
};

/** Animates a number from 0 to target with ease-out cubic. Starts after `delay` ms. */
function useCountUp(target: number, durationMs = 1400, delayMs = 600) {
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
      // Ease-out cubic: starts fast, settles at the end (like a score finalizing)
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

export function PlayerCard({
  totalScore,
  attributes,
  cardType,
  businessCategory,
}: PlayerCardProps) {
  // Split attributes into two columns (FUT-style). For 6 attrs: 3/3. For 4 attrs: 2/2.
  const half = Math.ceil(attributes.length / 2);
  const leftStats = attributes.slice(0, half);
  const rightStats = attributes.slice(half);

  // Animated score count-up (0 → totalScore), starts after the card flip settles.
  const animatedScore = useCountUp(totalScore, 1400, 650);

  return (
    // Perspective wrapper enables 3D transforms for the flip reveal
    <div
      className="w-full max-w-sm mx-auto"
      style={{ perspective: "1400px" }}
    >
      <motion.div
        initial={{ opacity: 0, rotateY: -55, scale: 0.75, y: 30 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
        transition={{
          duration: 0.9,
          type: "spring",
          stiffness: 120,
          damping: 16,
        }}
        style={{ transformStyle: "preserve-3d", transformPerspective: 1400 }}
      >
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            boxShadow: `0 0 80px ${cardType.gradientFrom}55, 0 25px 50px ${cardType.gradientFrom}30`,
          }}
        >
          {/* Card inner with gradient */}
          <div
            className="relative p-6 flex flex-col"
            style={{
              background: `linear-gradient(135deg, ${cardType.gradientFrom}, ${cardType.gradientTo})`,
              aspectRatio: "4/5",
            }}
          >
            {/* Foil shimmer: radial highlight top-left */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at top left, rgba(255,255,255,0.35) 0%, transparent 55%)`,
                mixBlendMode: "overlay",
              }}
            />

            {/* Grain texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundSize: "128px 128px",
              }}
            />

            {/* Hero row: left rail + big score */}
            <div className="flex-1 flex items-center gap-4 relative">
              {/* LEFT RAIL — flag, position code, crest */}
              <aside className="flex flex-col items-center gap-4 w-16 shrink-0">
                {/* Mexico flag — top */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-3xl leading-none"
                >
                  {"\uD83C\uDDF2\uD83C\uDDFD"}
                </motion.div>

                {/* Position code (e.g. "SB") + expanded label below */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col items-center leading-none"
                >
                  <span className="text-xl font-display font-extrabold text-white tracking-wider">
                    {categoryPositionCode[businessCategory]}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-white/60 mt-1">
                    {categoryShortLabel[businessCategory]}
                  </span>
                </motion.div>

                {/* Mexican tricolor divider — subtle identity mark */}
                <div
                  className="w-8 h-[2px] rounded-full opacity-80"
                  style={{
                    background:
                      "linear-gradient(90deg, #006847 0%, #006847 33.3%, #FFFFFF 33.3%, #FFFFFF 66.6%, #CE1126 66.6%, #CE1126 100%)",
                  }}
                  aria-hidden
                />

                {/* Mundial "crest" */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-xl leading-none">{"\u26BD"}</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-white/70 leading-none mt-0.5">
                    2026
                  </span>
                </motion.div>
              </aside>

              {/* HERO: XL score number with count-up animation + scale label below */}
              <div className="flex-1 flex flex-col items-center justify-center">
                <motion.div
                  className="font-display font-extrabold leading-none text-white text-[130px] min-[375px]:text-[160px] sm:text-[180px] tabular-nums"
                  style={{
                    textShadow: `0 6px 40px ${cardType.gradientTo}AA, 0 2px 8px rgba(0,0,0,0.3)`,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.3 }}
                >
                  {animatedScore}
                </motion.div>
                <motion.span
                  className="font-display font-bold text-white/60 text-[10px] uppercase tracking-[0.2em] mt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 0.4 }}
                >
                  de 100 puntos
                </motion.span>
              </div>
            </div>

            {/* Name bar */}
            <motion.div
              className="text-center relative mt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
            >
              <div className="text-xl font-display font-extrabold uppercase tracking-widest text-white">
                {cardType.name}
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-white/70 mt-1">
                {categoryLabels[businessCategory]}
              </div>
              <div className="text-[12px] font-medium text-white/85 mt-2 px-2 leading-snug text-balance">
                {cardType.tagline}
              </div>
            </motion.div>

            {/* Divider before stats */}
            <div className="relative border-t border-white/15 my-3" />

            {/* Stats in 2 columns (FUT style) */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 relative">
              {/* Left column */}
              <div className="flex flex-col gap-1.5">
                {leftStats.map((attr, i) => (
                  <StatRow key={attr.code} attr={attr} delayIndex={i} />
                ))}
              </div>
              {/* Right column */}
              <div className="flex flex-col gap-1.5 border-l border-white/10 pl-4">
                {rightStats.map((attr, i) => (
                  <StatRow
                    key={attr.code}
                    attr={attr}
                    delayIndex={i + leftStats.length}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatRow({
  attr,
  delayIndex,
}: {
  attr: AttributeScore;
  delayIndex: number;
}) {
  return (
    <motion.div
      className="flex items-center gap-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2 + delayIndex * 0.08 }}
    >
      <span className="text-lg font-display font-extrabold text-white leading-none w-8 text-right tabular-nums">
        {attr.score}
      </span>
      <span className="text-sm leading-none" aria-hidden>
        {attr.emoji}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-wider text-white/75 leading-none">
        {attr.shortLabel}
      </span>
    </motion.div>
  );
}
