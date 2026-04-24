"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { InsightMessage } from "@/data/insights";
import type { QuestionTheme } from "@/data/quiz-theme";

interface InsightInterstitialProps {
  insight: InsightMessage;
  theme: QuestionTheme;
  onContinue: () => void;
}

function computeAutoAdvanceMs(insight: InsightMessage): number {
  const wordCount = `${insight.opener} ${insight.headline}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const raw = 2000 + wordCount * 250;
  return Math.max(5000, Math.min(9000, raw));
}

export function InsightInterstitial({
  insight,
  theme,
  onContinue,
}: InsightInterstitialProps) {
  const autoAdvanceMs = computeAutoAdvanceMs(insight);
  const [secondsLeft, setSecondsLeft] = useState(
    Math.ceil(autoAdvanceMs / 1000),
  );

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(autoAdvanceMs - elapsed, 0);
      setSecondsLeft(Math.ceil(remaining / 1000));
      if (remaining <= 0) {
        clearInterval(interval);
        onContinue();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [onContinue, autoAdvanceMs]);

  return (
    <motion.div
      className="flex flex-col min-h-dvh bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-md mx-auto text-center space-y-5">
          <motion.div
            className="text-5xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            {insight.emoji}
          </motion.div>

          <motion.p
            className="text-xs font-display font-semibold uppercase tracking-wider"
            style={{ color: theme.accentColor }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            {insight.opener}
          </motion.p>

          <motion.h2
            className="text-xl sm:text-2xl font-display font-semibold tracking-tight leading-snug"
            style={{ color: theme.textColor }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
          >
            {insight.headline}
          </motion.h2>

          <motion.p
            className="text-[11px]"
            style={{ color: theme.mutedColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.2 }}
          >
            Fuente: {insight.source}
          </motion.p>
        </div>
      </main>

      <footer className="w-full py-6 px-6">
        <div className="max-w-md mx-auto space-y-3">
          <p
            className="text-xs text-center"
            style={{ color: theme.mutedColor, opacity: 0.6 }}
            aria-live="polite"
          >
            Auto-avanza en {secondsLeft}s
          </p>

          <motion.button
            type="button"
            onClick={onContinue}
            whileTap={{
              scale: 0.98,
              transition: { type: "spring", stiffness: 500, damping: 22 },
            }}
            className="w-full py-3 text-sm font-medium rounded-full transition-[filter] duration-150 hover:brightness-[0.94]"
            style={{
              background: theme.accentColor,
              color: "#FFFFFF",
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
          >
            Continuar
          </motion.button>
        </div>
      </footer>
    </motion.div>
  );
}
