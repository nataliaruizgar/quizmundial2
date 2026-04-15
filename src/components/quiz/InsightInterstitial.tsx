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

// Dynamic auto-advance based on content length.
// Only headline + opener are shown now (subtext removed) so timings are tighter.
// Formula: 2000ms base + 250ms per word, clamped to [5s, 9s].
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
      className="flex flex-col min-h-dvh relative overflow-hidden"
      style={{
        background: `linear-gradient(160deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Content centered */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-lg mx-auto text-center space-y-6">
          {/* Emoji */}
          <motion.div
            className="text-6xl"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            {insight.emoji}
          </motion.div>

          {/* Personalized opener (emotional hook based on previous answer) */}
          <motion.p
            className="text-lg sm:text-xl font-display font-bold uppercase tracking-wide"
            style={{ color: theme.accentColor }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {insight.opener}
          </motion.p>

          {/* Headline stat */}
          <motion.h2
            className="text-2xl sm:text-3xl font-display font-extrabold leading-tight"
            style={{ color: theme.textColor }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {insight.headline}
          </motion.h2>

          {/* Source citation */}
          <motion.p
            className="text-xs opacity-50"
            style={{ color: theme.textColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.3 }}
          >
            Fuente: {insight.source}
          </motion.p>
        </div>
      </main>

      {/* Bottom: continue button + progress */}
      <footer className="w-full py-6 px-6">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Subtle auto-advance indicator */}
          <p
            className="text-xs text-center opacity-40"
            style={{ color: theme.textColor }}
            aria-live="polite"
          >
            Auto-avanza en {secondsLeft}s
          </p>

          <motion.button
            type="button"
            onClick={onContinue}
            whileTap={{ scale: 0.95, transition: { type: "spring", stiffness: 500, damping: 18 } }}
            whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 20 } }}
            className="group w-full py-3.5 font-display font-bold rounded-full transition-shadow duration-300 shadow-lg hover:shadow-xl text-center"
            style={{
              background: theme.accentColor,
              color: theme.gradientFrom,
              boxShadow: `0 8px 24px ${theme.accentColor}55`,
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <span className="inline-flex items-center justify-center gap-2">
              <span>Continuar</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </motion.button>
        </div>
      </footer>
    </motion.div>
  );
}
