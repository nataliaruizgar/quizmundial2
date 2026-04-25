"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { questionThemes } from "@/data/quiz-theme";
import { useQuizState } from "@/hooks/useQuizState";
import { ProgressBar } from "./ProgressBar";
import { OptionButton } from "./OptionButton";
import { InsightInterstitial } from "./InsightInterstitial";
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
    reset,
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

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    router.push("/processing");

    const latestAnswers = useQuizState.getState().answers;
    const { attributes, totalScore, businessCategory } =
      calculateScores(latestAnswers);
    const gaps = detectGaps(latestAnswers);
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
  }, [router, setResults, setIsSubmitting]);

  const handleOptionClick = useCallback(
    (optionId: string) => {
      if (question.multiSelect) {
        toggleMultiSelect(question.id, optionId);
      } else {
        setAnswer(question.id, optionId);
        setTimeout(() => {
          if (isLastQuestion) {
            handleSubmit();
          } else {
            advanceWithInsight();
          }
        }, 350);
      }
    },
    [
      question,
      isLastQuestion,
      setAnswer,
      toggleMultiSelect,
      advanceWithInsight,
      handleSubmit,
    ]
  );

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      handleSubmit();
    } else {
      advanceWithInsight();
    }
  }, [isLastQuestion, advanceWithInsight, handleSubmit]);

  const handleRestart = useCallback(() => {
    const hasAnswers = Object.keys(useQuizState.getState().answers).length > 0;
    if (hasAnswers) {
      const confirmed = window.confirm(
        "¿Volver al inicio? Se perderán tus respuestas."
      );
      if (!confirmed) return;
    }
    reset();
    router.push("/");
  }, [reset, router]);

  const handleBack = useCallback(() => {
    if (currentQuestionIndex === 0) {
      handleRestart();
    } else {
      previousQuestion();
    }
  }, [currentQuestionIndex, handleRestart, previousQuestion]);

  // Show insight interstitial if active
  if (showingInsight) {
    return (
      <InsightInterstitial
        key="insight"
        insight={showingInsight}
        theme={theme}
        onContinue={dismissInsight}
      />
    );
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      {/* Header with progress */}
      <header className="w-full py-3 px-6">
        <div className="max-w-md mx-auto">
          <ProgressBar current={currentQuestionIndex} total={totalActive} theme={theme} />
        </div>
      </header>

      {/* Question area */}
      <main className="flex-1 flex flex-col justify-center px-6 py-8">
        <div className="max-w-md mx-auto w-full">
          <div key={question.id} className="space-y-6">
              {/* Question title */}
              <h2
                className="text-[22px] sm:text-2xl font-display font-semibold tracking-tight leading-tight"
                style={{ color: theme.textColor }}
              >
                {question.title}
              </h2>

              {/* Multi-select hint */}
              {question.multiSelect && (
                <p className="text-xs -mt-3" style={{ color: theme.mutedColor }}>
                  Puedes elegir más de una
                </p>
              )}

              {/* Options */}
              <div
                className={
                  layout === "card"
                    ? "grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 auto-rows-fr"
                    : "space-y-2.5"
                }
              >
                {question.options.map((option, index) => (
                  <motion.div
                    key={option.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.025,
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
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

              {/* Back button under options */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-70"
                  style={{ color: theme.mutedColor }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                  <span>Atrás</span>
                </button>
              </div>
          </div>
        </div>
      </main>

      {/* Navigation */}
      {(question.multiSelect || isLastQuestion) && (
        <footer className="w-full py-5 px-6">
          <div className="max-w-md mx-auto flex items-center justify-end gap-4">
            <motion.button
              type="button"
              onClick={handleNext}
              disabled={!hasAnswer || isSubmitting}
              whileTap={{
                scale: 0.98,
                transition: { type: "spring", stiffness: 500, damping: 22 },
              }}
              className="px-6 py-3 text-sm font-medium rounded-full transition-[filter] duration-150 disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-[0.94]"
              style={{
                background: theme.accentColor,
                color: "#FFFFFF",
              }}
            >
              {isSubmitting
                ? "Calculando..."
                : isLastQuestion
                  ? "Ver mi resultado"
                  : "Siguiente"}
            </motion.button>
          </div>
        </footer>
      )}
    </div>
  );
}
