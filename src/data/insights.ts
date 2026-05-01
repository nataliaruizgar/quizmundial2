import type { QuizAnswers } from "@/types/quiz";

export interface InsightMessage {
  emoji: string;
  /** Short emotional opener based on sentiment of the user's previous answer. */
  opener: string;
  /** The punchy stat. Keep short — this is the only body text shown. */
  headline: string;
  source: string;
}

interface InsightCondition {
  check: (answers: QuizAnswers) => boolean;
  message: InsightMessage;
}

export interface InsightConfig {
  /** Show this insight after this question ID */
  afterQuestionId: string;
  /** Fallback question ID if the primary one is skipped (for branching) */
  fallbackAfterQuestionId?: string;
  conditions: InsightCondition[];
  fallback: InsightMessage;
}

/**
 * Mid-quiz insight interstitials.
 * Each appears between questions to show personalized, verified data.
 * All statistics are verified with cited sources.
 */
export const insightConfigs: InsightConfig[] = [
  // ─── After P3 (Google visibility) ───
  {
    afterQuestionId: "p3",
    conditions: [
      {
        // User IS on Google
        check: (a) => a.p3 === "yes_gmb",
        message: {
          emoji: "\uD83C\uDF1F",
          opener: "¡Vas adelante!",
          headline:
            "Solo el 26.2% de los negocios en México usa internet para sus actividades. Aparecer en Google ya te pone adelante.",
          source: "INEGI, MiPyMEs 2025",
        },
      },
      {
        // User is NOT on Google
        check: (a) => a.p3 === "no" || a.p3 === "unsure",
        message: {
          emoji: "\uD83D\uDCA1",
          opener: "¡Te toca entrar al juego!",
          headline:
            "94.4% de los negocios en México no vende por internet.",
          source: "INEGI, Censos Económicos 2024",
        },
      },
    ],
    fallback: {
      emoji: "\uD83D\uDCCA",
      opener: "¿Sabías que?",
      headline:
        "Solo el 15% de las PyMEs mexicanas tiene estrategia digital efectiva.",
      source: "Concanaco Servytur 2024",
    },
  },

  // ─── After P5 (Shipping) — falls back to P4 for digital businesses ───
  {
    afterQuestionId: "p5",
    fallbackAfterQuestionId: "p4",
    conditions: [
      {
        // Can ship nationally
        check: (a) => a.p5 === "all_mexico",
        message: {
          emoji: "\uD83D\uDE80",
          opener: "¡Listo para el Mundial!",
          headline:
            "El Mundial 2026 podría generar hasta $200 mil MDP de derrama en México.",
          source: "CONCANACO SERVYTUR 2026",
        },
      },
      {
        // Local only or limited shipping — domestic tourism angle
        check: (a) => a.p5 === "local_only" || a.p5 === "some_cities",
        message: {
          emoji: "\uD83C\uDDF2\uD83C\uDDFD",
          opener: "¡Es momento de ampliar tu envío!",
          headline:
            "Hasta 5.5 millones de visitantes llegarán a México por el Mundial 2026.",
          source: "SECTUR 2025",
        },
      },
      {
        // Digital business (P5 skipped, showing after P4)
        check: (a) => a.p1 === "digital",
        message: {
          emoji: "\uD83C\uDF10",
          opener: "¿Sabías que?",
          headline:
            "El e-commerce en México creció 20% en 2024: $789 mil MDP.",
          source: "AMVO, Estudio de Venta Online 2025",
        },
      },
    ],
    fallback: {
      emoji: "\u26BD",
      opener: "¿Sabías que?",
      headline:
        "El Mundial 2026 podría generar hasta $200 mil MDP de derrama en México.",
      source: "CONCANACO SERVYTUR 2026",
    },
  },

  // ─── After P7 (Customer database) ───
  {
    afterQuestionId: "p7",
    conditions: [
      {
        // Has organized DB
        check: (a) => a.p7 === "organized_db",
        message: {
          emoji: "\uD83C\uDFC6",
          opener: "¡Tienes ventaja!",
          headline:
            "El 5% de los clientes más frecuentes genera el 35% de los ingresos en e-commerce.",
          source: "Smile.io, State of Ecommerce Customer Loyalty 2025",
        },
      },
      {
        // No client database
        check: (a) => a.p7 === "no_way",
        message: {
          emoji: "\uD83D\uDCB0",
          opener: "¡Ojo!",
          headline:
            "Un cliente nuevo cuesta hasta 25x más que retener uno existente.",
          source: "Harvard Business Review",
        },
      },
      {
        // Some contacts but disorganized
        check: (a) => a.p7 === "some_contacts",
        message: {
          emoji: "\uD83D\uDCC8",
          opener: "¡Es momento de organizar!",
          headline:
            "Subir 5% tu retención puede aumentar tus ganancias entre 25% y 95%.",
          source: "Bain & Company",
        },
      },
    ],
    fallback: {
      emoji: "\uD83D\uDC65",
      opener: "¿Sabías que?",
      headline:
        "El 5% de los clientes más frecuentes genera el 35% de los ingresos en e-commerce.",
      source: "Smile.io 2025",
    },
  },
];

/**
 * Get the insight to show after a given question, personalized to the user's answers.
 * Returns null if no insight is configured for that question.
 */
export function getInsightForQuestion(
  questionId: string,
  answers: QuizAnswers
): InsightMessage | null {
  // Find a config that matches this questionId (primary or fallback)
  const config = insightConfigs.find(
    (c) =>
      c.afterQuestionId === questionId ||
      c.fallbackAfterQuestionId === questionId
  );
  if (!config) return null;

  // If we matched on fallback, only show if the primary question was skipped
  if (config.afterQuestionId !== questionId) {
    // This means we matched on fallbackAfterQuestionId
    // Only show if the primary question wasn't answered (i.e., was skipped)
    if (answers[config.afterQuestionId] !== undefined) return null;
  }

  // Find the first matching condition
  for (const condition of config.conditions) {
    if (condition.check(answers)) {
      return condition.message;
    }
  }

  return config.fallback;
}
