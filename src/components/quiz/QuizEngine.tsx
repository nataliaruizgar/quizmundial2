"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { questionThemes } from "@/data/quiz-theme";
import { useQuizState } from "@/hooks/useQuizState";
import { ProgressBar } from "./ProgressBar";
import { OptionButton } from "./OptionButton";
import { InsightInterstitial } from "./InsightInterstitial";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { calculateScores } from "@/lib/scoring/engine";
import { detectGaps } from "@/lib/scoring/gaps";
import { getCardType } from "@/data/card-types";
import { getInsightForQuestion } from "@/data/insights";
import type { InsightMessage } from "@/data/insights";

export function QuizEngine() {
  const router = useRouter();
  const {
    currentQuestionIndex,
    answers,
    isSubmitting,
    setAnswer,
    toggleMultiSelect,
    nextQuestion,
    previousQuestion,
    setResults,
    setIsSubmitting,
    getCurrentQuestion,
    getTotalActiveQuestions,
    getIsLastQuestion,
  } = useQuizState();

  const [showingInsight, setShowingInsight] = useState<InsightMessage | null>(null);

  const question = getCurrentQuestion();
  const theme = questionThemes[question.id] ?? questionThemes.p1;
  const totalActive = getTotalActiveQuestions();
  const isLastQuestion = getIsLastQuestion();
  const layout = question.layout ?? "list";

  const currentAnswer = answers[question.id];
  const hasAnswer = question.multiSelect
    ? Array.isArray(currentAnswer) && currentAnswer.length > 0
    : !!currentAnswer;

  /** Advance to next question, showing insight interstitial if applicable */
  const advanceWithInsight = useCallback(() => {
    const currentQ = getCurrentQuestion();
    const currentAnswers = useQuizState.getState().answers;
    const insight = getInsightForQuestion(currentQ.id, currentAnswers);

    if (insight) {
      setShowingInsight(insight);
    } else {
      nextQuestion();
    }
  }, [getCurrentQuestion, nextQuestion]);

  const dismissInsight = useCallback(() => {
    setShowingInsight(null);
    nextQuestion();
  }, [nextQuestion]);

  const handleOptionClick = useCallback(
    (optionId: string) => {
      if (question.multiSelect) {
        toggleMultiSelect(question.id, optionId);
      } else {
        setAnswer(question.id, optionId);
        if (!isLastQuestion) {
          setTimeout(() => advanceWithInsight(), 350);
        }
      }
    },
    [question, isLastQuestion, setAnswer, toggleMultiSelect, advanceWithInsight]
  );

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      handleSubmit();
    } else {
      advanceWithInsight();
    }
  }, [isLastQuestion, advanceWithInsight]);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    router.push("/processing");

    const { attributes, totalScore, cardType, businessCategory } =
      calculateScores(answers);
    const gaps = detectGaps(answers);
    const card = getCardType(totalScore);

    await new Promise((resolve) => setTimeout(resolve, 4500));

    setResults({
      sessionId: crypto.randomUUID(),
      totalScore,
      attributes,
      cardType: card,
      businessCategory,
      gaps,
    });

    router.push("/results");
  }, [answers, router, setResults, setIsSubmitting]);

  // Show insight interstitial if active
  if (showingInsight) {
    return (
      <AnimatePresence mode="wait">
        <InsightInterstitial
          key="insight"
          insight={showingInsight}
          theme={theme}
          onContinue={dismissInsight}
        />
      </AnimatePresence>
    );
  }

  return (
    <div
      className="flex flex-col min-h-dvh relative overflow-hidden"
      style={{
        background: `linear-gradient(160deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
        transition: "background 0.5s ease",
      }}
    >
      <GrainOverlay />

      {/* Header with progress (persistent across questions for tick animation) */}
      <header className="w-full py-4 px-6 relative z-10">
        <div className="max-w-2xl mx-auto">
          <ProgressBar current={currentQuestionIndex} total={totalActive} theme={theme} />
        </div>
      </header>

      {/* Question area — slides horizontally between questions */}
      <main className="flex-1 flex flex-col justify-center px-6 py-8 relative z-1 overflow-hidden">
        <div className="max-w-2xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Recta final: milestone banner before the last two (fiscal) questions */}
              {question.id === "p8" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 18 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-display font-bold uppercase tracking-wide"
                  style={{
                    background: `${theme.accentColor}22`,
                    color: theme.accentColor,
                    border: `1px solid ${theme.accentColor}55`,
                  }}
                >
                  <span>⚽</span>
                  <span>Recta final · últimas 2 preguntas</span>
                </motion.div>
              )}

              {/* Question title */}
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold leading-tight"
                style={{ color: theme.textColor }}
              >
                {question.title}
              </h2>

              {/* Multi-select hint */}
              {question.multiSelect && (
                <p className="text-sm -mt-4" style={{ color: theme.mutedColor }}>
                  Puedes elegir más de una opción
                </p>
              )}

              {/* Options */}
              <div
                className={
                  layout === "card"
                    ? "grid grid-cols-1 min-[400px]:grid-cols-2 gap-4 auto-rows-fr"
                    : "space-y-3"
                }
              >
                {question.options.map((option, index) => (
                  <motion.div
                    key={option.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.15 + index * 0.07,
                      type: "spring",
                      stiffness: 400,
                      damping: 20,
                    }}
                  >
                    <OptionButton
                      visual={option.visual}
                      label={option.label}
                      layout={layout}
                      multiSelect={question.multiSelect}
                      theme={theme}
                      selected={
                        question.multiSelect
                          ? ((currentAnswer as string[]) || []).includes(option.id)
                          : currentAnswer === option.id
                      }
                      onClick={() => handleOptionClick(option.id)}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Navigation */}
        <footer className="w-full py-6 px-6 relative z-10">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={previousQuestion}
              disabled={currentQuestionIndex === 0}
              className="px-6 py-3 text-sm font-medium transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
              style={{ color: theme.mutedColor }}
            >
              ← Anterior
            </button>

            {(question.multiSelect || isLastQuestion) && (
              <motion.button
                type="button"
                onClick={handleNext}
                disabled={!hasAnswer || isSubmitting}
                whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
                whileHover={
                  !hasAnswer || isSubmitting
                    ? undefined
                    : { scale: 1.04, transition: { type: "spring", stiffness: 400, damping: 20 } }
                }
                className="group px-8 py-3 font-display font-bold rounded-full transition-shadow duration-300 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                style={{
                  background: theme.accentColor,
                  color: theme.gradientFrom,
                  boxShadow:
                    !hasAnswer || isSubmitting
                      ? undefined
                      : `0 8px 24px ${theme.accentColor}55`,
                }}
              >
                {isSubmitting ? (
                  "Calculando..."
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <span>{isLastQuestion ? "Ver mi resultado" : "Siguiente"}</span>
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                )}
              </motion.button>
            )}
          </div>
        </footer>
    </div>
  );
}
