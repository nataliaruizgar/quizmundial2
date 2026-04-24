/**
 * IG-survey feel: un solo tema neutro para todas las preguntas.
 * Fondo blanco consistente, coral como único acento.
 */
export interface QuestionTheme {
  gradientFrom: string;
  gradientTo: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  optionBg: string;
  optionBorder: string;
  optionSelectedBg: string;
  optionSelectedBorder: string;
  optionText: string;
  optionSelectedText: string;
}

export const quizTheme: QuestionTheme = {
  gradientFrom: "#FFFFFF",
  gradientTo: "#FFFFFF",
  textColor: "#111111",
  mutedColor: "#6B6B6B",
  accentColor: "#DA3B2B",
  optionBg: "#FFFFFF",
  optionBorder: "#EEEAE4",
  optionSelectedBg: "rgba(218,59,43,0.06)",
  optionSelectedBorder: "#DA3B2B",
  optionText: "#111111",
  optionSelectedText: "#B8321F",
};

const ids = ["p1", "p2", "p3", "p4", "p4b", "p5", "p6", "p7", "p8", "p9"];
export const questionThemes: Record<string, QuestionTheme> = Object.fromEntries(
  ids.map((id) => [id, quizTheme]),
);
