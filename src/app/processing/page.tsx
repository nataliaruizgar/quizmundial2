"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useQuizState } from "@/hooks/useQuizState";

const TOTAL_DURATION = 4500;

const steps = [
  "Analizando tu negocio",
  "Comparando con negocios en México",
  "Identificando oportunidades",
  "Preparando tu reporte personalizado",
];

export default function ProcessingPage() {
  const router = useRouter();
  const { isComplete } = useQuizState();
  const [progress, setProgress] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (isComplete) {
      router.push("/results");
    }
  }, [isComplete, router]);

  useEffect(() => {
    startTime.current = Date.now();
    const stepInterval = TOTAL_DURATION / steps.length;

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - (startTime.current ?? Date.now());
      const pct = Math.min(Math.round((elapsed / TOTAL_DURATION) * 100), 100);
      setProgress(pct);

      const stepsCompleted = Math.min(
        Math.floor(elapsed / stepInterval),
        steps.length,
      );
      setCompletedSteps(stepsCompleted);

      if (pct >= 100) clearInterval(progressTimer);
    }, 50);

    return () => clearInterval(progressTimer);
  }, []);

  return (
    <div className="flex flex-col min-h-dvh bg-white px-6 py-12">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="text-center space-y-3">
            <motion.h2
              className="text-xl sm:text-2xl font-display font-semibold tracking-tight"
              style={{ color: "var(--color-ink)" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              Analizando tus respuestas…
            </motion.h2>
            <motion.p
              className="text-sm"
              style={{ color: "var(--color-ink-muted)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              Tardamos unos segundos en armar tu carta.
            </motion.p>
          </div>

          <motion.div
            className="w-full h-[3px] rounded-full overflow-hidden"
            style={{ background: "var(--color-line)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-100 ease-linear"
              style={{
                width: `${progress}%`,
                background: "var(--color-coral)",
              }}
            />
          </motion.div>

          <motion.ul
            className="space-y-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            {steps.map((step, i) => {
              const isDone = i < completedSteps;
              const isCurrent = i === completedSteps;

              return (
                <li key={step} className="flex items-center gap-3">
                  <div
                    className="relative w-5 h-5 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300"
                    style={{
                      background: isDone ? "var(--color-coral)" : "transparent",
                      border: isDone
                        ? "1px solid var(--color-coral)"
                        : isCurrent
                          ? "1px solid var(--color-line-strong)"
                          : "1px solid var(--color-line)",
                    }}
                  >
                    {isDone && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </div>

                  <span
                    className="text-sm transition-colors duration-300"
                    style={{
                      color: isDone
                        ? "var(--color-ink)"
                        : isCurrent
                          ? "var(--color-ink)"
                          : "var(--color-ink-muted)",
                      opacity: isDone ? 1 : isCurrent ? 1 : 0.55,
                    }}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
