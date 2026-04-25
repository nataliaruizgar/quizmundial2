export type BusinessCategory =
  | "physical_products"
  | "food_beverage"
  | "health_wellness"
  | "digital";

export type AttributeCode = "DIG" | "COB" | "ENV" | "INV" | "CLI" | "PRO";

/** Identifies the visual icon for an option. Either a Lucide icon name or an emoji string. */
export type OptionVisual =
  | { kind: "icon"; name: LucideIconName; tone?: "neutral" | "success" | "danger" | "warning" }
  | { kind: "emoji"; value: string };

/** Names of Lucide icons used across the quiz. Keep in sync with imports in OptionButton. */
export type LucideIconName =
  | "Package"
  | "Shirt"
  | "UtensilsCrossed"
  | "HeartPulse"
  | "Sparkles"
  | "Globe"
  | "Laptop"
  | "Store"
  | "ShoppingCart"
  | "Monitor"
  | "Smartphone"
  | "MessageCircle"
  | "CheckCircle2"
  | "XCircle"
  | "HelpCircle"
  | "MapPin"
  | "RefreshCw"
  | "AlertCircle"
  | "ClipboardList"
  | "Archive";

export interface QuestionOption {
  id: string;
  visual: OptionVisual;
  label: string;
  /** Score value for single-select questions (0-99). Null for P1 (no score). */
  scoreValue: number | null;
}

export interface Question {
  id: string; // "p1" through "p9"
  number: number; // 1-9
  title: string;
  /** Which attribute(s) this question feeds */
  attributes: AttributeCode[];
  /** Whether multiple options can be selected */
  multiSelect: boolean;
  options: QuestionOption[];
  /** Layout mode: "card" for grid cards, "list" for horizontal list */
  layout?: "card" | "list";
  /** Developer note about scoring */
  devNote?: string;
}

export type AnswerValue = string | string[];

export type QuizAnswers = Record<string, AnswerValue>;

export interface QuizSession {
  id: string;
  createdAt: string;
  responses: QuizAnswers;
  scoreTotal: number;
  scoreDig: number;
  scoreCob: number;
  scoreEnv: number;
  scoreInv: number;
  scoreCli: number;
  scorePro: number;
  cardType: CardTypeId;
  businessCategory: BusinessCategory;
  detectedGaps: string[];
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  channel: "web" | "whatsapp";
  cardImageUrl?: string;
}

export type CardTypeId =
  | "champion"
  | "first_division"
  | "reinforcements"
  | "time_to_enter";

export interface CardType {
  id: CardTypeId;
  name: string;
  scoreRange: [number, number];
  color: string;
  colorLight: string;
  gradientFrom: string;
  gradientTo: string;
  tone: string;
  /** Plain-language verdict shown above and inside the card. */
  tagline: string;
}

export interface AttributeScore {
  code: AttributeCode;
  name: string;
  score: number;
  shortLabel: string;
  emoji: string;
  skipped?: boolean;
}

export interface QuizResult {
  sessionId: string;
  totalScore: number;
  attributes: AttributeScore[];
  cardType: CardType;
  businessCategory: BusinessCategory;
  gaps: GapContent[];
}

export interface GapContent {
  id: string;
  title: string;
  content: string;
  ctaLabel?: string;
  ctaUrl?: string;
  hasCta: boolean;
}
