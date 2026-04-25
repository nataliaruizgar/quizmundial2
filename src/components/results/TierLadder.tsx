"use client";

import { motion } from "framer-motion";
import { cardTypes } from "@/data/card-types";
import type { CardType } from "@/types/quiz";

interface TierLadderProps {
  totalScore: number;
  cardType: CardType;
}

export function TierLadder({ totalScore, cardType }: TierLadderProps) {
  const ordered = [...cardTypes].sort(
    (a, b) => a.scoreRange[0] - b.scoreRange[0],
  );
  const currentIdx = ordered.findIndex((t) => t.id === cardType.id);
  const nextTier = ordered[currentIdx + 1];
  const pointsToNext = nextTier
    ? Math.max(nextTier.scoreRange[0] - totalScore, 0)
    : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="max-w-md mx-auto w-full"
      aria-label="Escalera de niveles"
    >
      <div className="flex items-stretch gap-1.5">
        {ordered.map((tier) => {
          const isCurrent = tier.id === cardType.id;
          return (
            <div key={tier.id} className="flex-1 flex flex-col items-center gap-1.5">
              <div
                className="w-full h-2 rounded-full transition-opacity"
                style={{
                  background: `linear-gradient(90deg, ${tier.gradientFrom}, ${tier.gradientTo})`,
                  opacity: isCurrent ? 1 : 0.22,
                }}
              />
              <span
                className="text-[10px] font-semibold leading-tight text-center px-0.5"
                style={{
                  color: isCurrent ? "var(--color-ink)" : "var(--color-ink-muted)",
                  opacity: isCurrent ? 1 : 0.55,
                }}
              >
                {tier.name}
              </span>
              <span
                className="text-[9px] tabular-nums leading-none"
                style={{
                  color: "var(--color-ink-muted)",
                  opacity: isCurrent ? 0.85 : 0.4,
                }}
              >
                {tier.scoreRange[0]}–{tier.scoreRange[1]}
              </span>
            </div>
          );
        })}
      </div>

      {nextTier && (
        <p
          className="text-center text-xs mt-3"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Te faltan{" "}
          <strong style={{ color: "var(--color-ink)" }}>
            {pointsToNext} {pointsToNext === 1 ? "punto" : "puntos"}
          </strong>{" "}
          para llegar a <em className="not-italic font-semibold">{nextTier.name}</em>.
        </p>
      )}
    </motion.section>
  );
}
