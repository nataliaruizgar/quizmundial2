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
    <div className="w-full flex items-center gap-3">
      <div
        className="flex-1 h-[3px] rounded-full overflow-hidden"
        style={{ background: "var(--color-line)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: theme.accentColor }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <span
        className="text-xs font-medium tabular-nums shrink-0"
        style={{ color: theme.mutedColor }}
      >
        {current + 1}/{total}
      </span>
    </div>
  );
}
