"use client";

import { create } from "zustand";
import type {
  QuizAnswers,
  AnswerValue,
  AttributeScore,
  CardType,
  BusinessCategory,
  GapContent,
} from "@/types/quiz";
import { questions } from "@/data/questions";
import { getSkippedQuestionIds } from "@/data/branching";

interface QuizState {
  // Quiz flow
  currentQuestionIndex: number; // Index into activeQuestions, not raw questions array
  answers: QuizAnswers;
  isSubmitting: boolean;
  isComplete: boolean;

  // Results
  sessionId: string | null;
  totalScore: number | null;
  attributes: AttributeScore[] | null;
  cardType: CardType | null;
  businessCategory: BusinessCategory | null;
  gaps: GapContent[] | null;
  cardImageUrl: string | null;

  // Computed helpers
  getActiveQuestions: () => typeof questions;
  getCurrentQuestion: () => (typeof questions)[0];
  getTotalActiveQuestions: () => number;
  getIsLastQuestion: () => boolean;

  // Actions
  setAnswer: (questionId: string, value: AnswerValue) => void;
  toggleMultiSelect: (questionId: string, optionId: string) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  setResults: (results: {
    sessionId: string;
    totalScore: number;
    attributes: AttributeScore[];
    cardType: CardType;
    businessCategory: BusinessCategory;
    gaps: GapContent[];
  }) => void;
  setCardImageUrl: (url: string) => void;
  setIsSubmitting: (value: boolean) => void;
  setIsComplete: (value: boolean) => void;
  reset: () => void;
}

function computeActiveQuestions(answers: QuizAnswers) {
  const skipped = getSkippedQuestionIds(answers);
  return questions.filter((q) => !skipped.has(q.id));
}

const initialState = {
  currentQuestionIndex: 0,
  answers: {} as QuizAnswers,
  isSubmitting: false,
  isComplete: false,
  sessionId: null,
  totalScore: null,
  attributes: null,
  cardType: null,
  businessCategory: null,
  gaps: null,
  cardImageUrl: null,
};

export const useQuizState = create<QuizState>((set, get) => ({
  ...initialState,

  getActiveQuestions: () => computeActiveQuestions(get().answers),

  getCurrentQuestion: () => {
    const active = computeActiveQuestions(get().answers);
    return active[get().currentQuestionIndex] ?? active[0];
  },

  getTotalActiveQuestions: () => computeActiveQuestions(get().answers).length,

  getIsLastQuestion: () => {
    const active = computeActiveQuestions(get().answers);
    return get().currentQuestionIndex === active.length - 1;
  },

  setAnswer: (questionId, value) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: value },
    })),

  toggleMultiSelect: (questionId, optionId) =>
    set((state) => {
      const current = (state.answers[questionId] as string[]) || [];
      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return { answers: { ...state.answers, [questionId]: next } };
    }),

  nextQuestion: () =>
    set((state) => {
      const active = computeActiveQuestions(state.answers);
      return {
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex + 1,
          active.length - 1
        ),
      };
    }),

  previousQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
    })),

  setResults: (results) =>
    set({
      ...results,
      isComplete: true,
      isSubmitting: false,
    }),

  setCardImageUrl: (url) => set({ cardImageUrl: url }),

  setIsSubmitting: (value) => set({ isSubmitting: value }),

  setIsComplete: (value) => set({ isComplete: value }),

  reset: () => set(initialState),
}));
