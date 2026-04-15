"use client";

import { motion } from "framer-motion";
import type { QuestionTheme } from "@/data/quiz-theme";

interface ProgressBarProps {
  current: number;
  total: number;
  theme: QuestionTheme;
}

export function ProgressBar({ current, total, theme }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center text-sm" style={{ color: theme.mutedColor }}>
        <motion.span
          key={current}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="font-display font-bold"
          style={{ color: theme.textColor }}
        >
          {current + 1}/{total}
        </motion.span>
        <motion.span
          key={`pct-${current}`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {Math.round(progress)}%
        </motion.span>
      </div>
      <div
        className="relative w-full h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.15)" }}
      >
        {/* Filled portion — animates width on progress change */}
        <motion.div
          className="relative h-full rounded-full overflow-hidden"
          style={{ background: theme.accentColor }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Shimmer overlay: moving highlight that loops across the filled bar */}
          <div
            className="absolute inset-0 quiz-progress-shimmer pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
            }}
            aria-hidden
          />
        </motion.div>
      </div>
    </div>
  );
}
