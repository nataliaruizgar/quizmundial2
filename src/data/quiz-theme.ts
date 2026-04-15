/**
 * Each question has its own full-bleed gradient and text color.
 * The quiz progressively shifts through Mexican-inspired colors,
 * building energy as you advance.
 *
 * Keyed by question ID for branching-aware lookup.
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

export const questionThemes: Record<string, QuestionTheme> = {
  // P1 - Warm intro: soft coral/peach
  p1: {
    gradientFrom: "#FDE8E0",
    gradientTo: "#FAD0C0",
    textColor: "#1A1A1A",
    mutedColor: "#7A5A50",
    accentColor: "#DA3B2B",
    optionBg: "rgba(255,255,255,0.7)",
    optionBorder: "rgba(255,255,255,0.9)",
    optionSelectedBg: "rgba(218,59,43,0.12)",
    optionSelectedBorder: "#DA3B2B",
    optionText: "#1A1A1A",
    optionSelectedText: "#B8321F",
  },
  // P2 - Deep green/teal
  p2: {
    gradientFrom: "#0D3B2E",
    gradientTo: "#0A5C4A",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.6)",
    accentColor: "#4AE3B5",
    optionBg: "rgba(255,255,255,0.1)",
    optionBorder: "rgba(255,255,255,0.2)",
    optionSelectedBg: "rgba(74,227,181,0.2)",
    optionSelectedBorder: "#4AE3B5",
    optionText: "#FFFFFF",
    optionSelectedText: "#4AE3B5",
  },
  // P3 - Vibrant rosa mexicano
  p3: {
    gradientFrom: "#C2185B",
    gradientTo: "#E91E8C",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.65)",
    accentColor: "#FFD54F",
    optionBg: "rgba(255,255,255,0.12)",
    optionBorder: "rgba(255,255,255,0.25)",
    optionSelectedBg: "rgba(255,213,79,0.2)",
    optionSelectedBorder: "#FFD54F",
    optionText: "#FFFFFF",
    optionSelectedText: "#FFD54F",
  },
  // P4 - Rich orange/amber
  p4: {
    gradientFrom: "#E65100",
    gradientTo: "#F57C00",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.65)",
    accentColor: "#FFFFFF",
    optionBg: "rgba(255,255,255,0.12)",
    optionBorder: "rgba(255,255,255,0.25)",
    optionSelectedBg: "rgba(255,255,255,0.25)",
    optionSelectedBorder: "#FFFFFF",
    optionText: "#FFFFFF",
    optionSelectedText: "#FFFFFF",
  },
  // P4b - Warm amber (continuation of P4 energy, for food_beverage filter)
  p4b: {
    gradientFrom: "#E65100",
    gradientTo: "#EF6C00",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.65)",
    accentColor: "#FFE082",
    optionBg: "rgba(255,255,255,0.12)",
    optionBorder: "rgba(255,255,255,0.25)",
    optionSelectedBg: "rgba(255,224,130,0.2)",
    optionSelectedBorder: "#FFE082",
    optionText: "#FFFFFF",
    optionSelectedText: "#FFE082",
  },
  // P5 - Deep purple/morado
  p5: {
    gradientFrom: "#4A148C",
    gradientTo: "#7B1FA2",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.6)",
    accentColor: "#E040FB",
    optionBg: "rgba(255,255,255,0.1)",
    optionBorder: "rgba(255,255,255,0.2)",
    optionSelectedBg: "rgba(224,64,251,0.2)",
    optionSelectedBorder: "#E040FB",
    optionText: "#FFFFFF",
    optionSelectedText: "#E040FB",
  },
  // P6 - Electric blue/turquoise
  p6: {
    gradientFrom: "#006064",
    gradientTo: "#00ACC1",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.6)",
    accentColor: "#80DEEA",
    optionBg: "rgba(255,255,255,0.1)",
    optionBorder: "rgba(255,255,255,0.2)",
    optionSelectedBg: "rgba(128,222,234,0.2)",
    optionSelectedBorder: "#80DEEA",
    optionText: "#FFFFFF",
    optionSelectedText: "#80DEEA",
  },
  // P7 - Warm gold/dorado
  p7: {
    gradientFrom: "#B8860B",
    gradientTo: "#DAA520",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.65)",
    accentColor: "#FFFFFF",
    optionBg: "rgba(255,255,255,0.12)",
    optionBorder: "rgba(255,255,255,0.25)",
    optionSelectedBg: "rgba(255,255,255,0.25)",
    optionSelectedBorder: "#FFFFFF",
    optionText: "#FFFFFF",
    optionSelectedText: "#FFFFFF",
  },
  // P8 - Deep navy/midnight
  p8: {
    gradientFrom: "#0D1B2A",
    gradientTo: "#1B3A5C",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.5)",
    accentColor: "#64B5F6",
    optionBg: "rgba(255,255,255,0.08)",
    optionBorder: "rgba(255,255,255,0.15)",
    optionSelectedBg: "rgba(100,181,246,0.2)",
    optionSelectedBorder: "#64B5F6",
    optionText: "#FFFFFF",
    optionSelectedText: "#64B5F6",
  },
  // P9 - Final: intense red/coral (T1 energy for the climax)
  p9: {
    gradientFrom: "#B71C1C",
    gradientTo: "#E53935",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255,255,255,0.65)",
    accentColor: "#FFD54F",
    optionBg: "rgba(255,255,255,0.12)",
    optionBorder: "rgba(255,255,255,0.25)",
    optionSelectedBg: "rgba(255,213,79,0.2)",
    optionSelectedBorder: "#FFD54F",
    optionText: "#FFFFFF",
    optionSelectedText: "#FFD54F",
  },
};
