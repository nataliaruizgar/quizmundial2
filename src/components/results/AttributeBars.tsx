"use client";

import { motion } from "framer-motion";
import type { AttributeScore, CardType } from "@/types/quiz";

interface AttributeBarsProps {
  attributes: AttributeScore[];
  cardType: CardType;
}

export function AttributeBars({ attributes, cardType }: AttributeBarsProps) {
  const visible = attributes.filter((a) => !a.skipped);

  return (
    <section className="max-w-md mx-auto w-full" aria-label="Puntajes por categoría">
      <ul className="space-y-3">
        {visible.map((attr, i) => (
          <motion.li
            key={attr.code}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.06 }}
            className="flex items-center gap-3"
          >
            <span className="text-base leading-none w-5 text-center" aria-hidden>
              {attr.emoji}
            </span>
            <span
              className="text-[11px] font-bold uppercase tracking-wider w-20 shrink-0"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {attr.shortLabel}
            </span>
            <div
              className="flex-1 h-1.5 rounded-full overflow-hidden"
              style={{ background: "var(--color-line)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: cardType.gradientFrom }}
                initial={{ width: 0 }}
                animate={{ width: `${attr.score}%` }}
                transition={{ delay: 0.6 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span
              className="text-sm font-display font-extrabold tabular-nums w-8 text-right"
              style={{ color: "var(--color-ink)" }}
            >
              {attr.score}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
