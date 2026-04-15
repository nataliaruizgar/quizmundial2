"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useQuizState } from "@/hooks/useQuizState";

const TOTAL_DURATION = 4500; // ms — matches the timeout in QuizEngine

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
  const startTime = useRef(Date.now());

  // Redirect when results are ready
  useEffect(() => {
    if (isComplete) {
      router.push("/results");
    }
  }, [isComplete, router]);

  // Animate progress + steps
  useEffect(() => {
    const stepInterval = TOTAL_DURATION / steps.length;

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime.current;
      const pct = Math.min(Math.round((elapsed / TOTAL_DURATION) * 100), 100);
      setProgress(pct);

      const stepsCompleted = Math.min(
        Math.floor(elapsed / stepInterval),
        steps.length
      );
      setCompletedSteps(stepsCompleted);

      if (pct >= 100) clearInterval(progressTimer);
    }, 50);

    return () => clearInterval(progressTimer);
  }, []);

  return (
    <div
      className="flex flex-col min-h-dvh px-6 py-12 relative overflow-hidden"
      style={{ background: "#004D35" }}
    >
      {/* Mexican palette blobs: match landing */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full"
        style={{
          background: "radial-gradient(circle, #F6BD16 0%, transparent 65%)",
          opacity: 0.28,
          filter: "blur(70px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -right-40 w-[520px] h-[520px] rounded-full"
        style={{
          background: "radial-gradient(circle, #E4007C 0%, transparent 65%)",
          opacity: 0.22,
          filter: "blur(80px)",
        }}
      />
      {/* Top section — percentage + title */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        {/* Big animated percentage */}
        <motion.div
          className="text-[80px] sm:text-[100px] font-display font-extrabold text-white leading-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {progress}%
        </motion.div>

        {/* Title */}
        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            Estamos preparando todo
            <br />
            para ti
          </h2>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="w-full max-w-xs h-1.5 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-100 ease-linear"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #F6BD16, #E4007C)",
            }}
          />
        </motion.div>

        {/* Dynamic step text below bar */}
        <div className="h-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={completedSteps}
              className="text-xs text-white/40 text-center"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {completedSteps < steps.length
                ? `${steps[completedSteps]}...`
                : "Casi listo..."}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom section — steps checklist */}
      <motion.div
        className="w-full max-w-sm mx-auto rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-xs font-medium text-white/30 uppercase tracking-wider mb-4">
          Tu reporte incluirá
        </p>
        <div className="space-y-3.5">
          {steps.map((step, i) => {
            const isDone = i < completedSteps;
            const isCurrent = i === completedSteps;

            return (
              <div key={step} className="flex items-center gap-3">
                {/* Check circle */}
                <div className="relative w-5 h-5 shrink-0 flex items-center justify-center">
                  {isDone ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                    </motion.div>
                  ) : (
                    <div
                      className={`w-4 h-4 rounded-full border ${
                        isCurrent
                          ? "border-white/40 animate-pulse"
                          : "border-white/15"
                      }`}
                    />
                  )}
                </div>

                {/* Step text */}
                <span
                  className={`text-sm transition-colors duration-300 ${
                    isDone
                      ? "text-white/80"
                      : isCurrent
                        ? "text-white/50"
                        : "text-white/20"
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
