import type {
  QuizAnswers,
  AttributeScore,
  AttributeCode,
  CardTypeId,
  BusinessCategory,
} from "@/types/quiz";
import { questions } from "@/data/questions";
import { getCardType } from "@/data/card-types";
import { shouldIncludeShippingAttributes } from "@/data/branching";

const ATTRIBUTE_META: Record<
  AttributeCode,
  { name: string; shortLabel: string; emoji: string }
> = {
  DIG: { name: "Presencia Digital", shortLabel: "Digital", emoji: "\uD83C\uDF10" },
  COB: { name: "Cobro", shortLabel: "Pagos", emoji: "\uD83D\uDCB3" },
  ENV: { name: "Envios", shortLabel: "Envios", emoji: "\uD83D\uDCE6" },
  INV: { name: "Inventario", shortLabel: "Stock", emoji: "\uD83D\uDCCA" },
  CLI: { name: "Clientes", shortLabel: "Clientes", emoji: "\uD83D\uDC65" },
  PRO: { name: "Profesionalizacion", shortLabel: "Legal", emoji: "\uD83D\uDCCB" },
};

/**
 * P2 is multi-select: sum of selected option scores, capped at 90.
 */
function scoreP2(selected: string[]): number {
  const p2 = questions.find((q) => q.id === "p2")!;
  const total = selected.reduce((sum, optId) => {
    const opt = p2.options.find((o) => o.id === optId);
    return sum + (opt?.scoreValue ?? 0);
  }, 0);
  return Math.min(total, 90);
}

/**
 * Single-select question score: returns the scoreValue of the selected option.
 */
function scoreSingle(questionId: string, answerId: string): number {
  const q = questions.find((q) => q.id === questionId)!;
  const opt = q.options.find((o) => o.id === answerId);
  return opt?.scoreValue ?? 0;
}

/**
 * Compute attribute scores from raw answers.
 * Only includes ENV and INV when the user answered P5/P6 (not skipped).
 */
export function computeAttributes(answers: QuizAnswers): AttributeScore[] {
  const includeShipping = shouldIncludeShippingAttributes(answers);

  // DIG = P2 (60%) + P3 (40%)
  const p2Score = Array.isArray(answers.p2) ? scoreP2(answers.p2) : 0;
  const p3Score = scoreSingle("p3", answers.p3 as string);
  const dig = Math.round(p2Score * 0.6 + p3Score * 0.4);

  // COB = P4
  const cob = scoreSingle("p4", answers.p4 as string);

  // CLI = P7
  const cli = scoreSingle("p7", answers.p7 as string);

  // PRO = P8 (50%) + P9 (50%)
  const p8Score = scoreSingle("p8", answers.p8 as string);
  const p9Score = scoreSingle("p9", answers.p9 as string);
  const pro = Math.round(p8Score * 0.5 + p9Score * 0.5);

  const attrs: AttributeScore[] = [
    makeAttr("DIG", dig),
    makeAttr("COB", cob),
  ];

  if (includeShipping) {
    const env = scoreSingle("p5", answers.p5 as string);
    const inv = scoreSingle("p6", answers.p6 as string);
    attrs.push(makeAttr("ENV", env));
    attrs.push(makeAttr("INV", inv));
  }

  attrs.push(makeAttr("CLI", cli));
  attrs.push(makeAttr("PRO", pro));

  return attrs;
}

function makeAttr(code: AttributeCode, rawScore: number): AttributeScore {
  const meta = ATTRIBUTE_META[code];
  return {
    code,
    name: meta.name,
    shortLabel: meta.shortLabel,
    emoji: meta.emoji,
    score: Math.max(0, Math.min(99, rawScore)),
  };
}

/**
 * Compute total score (average of active attributes).
 */
export function computeTotalScore(attributes: AttributeScore[]): number {
  const active = attributes.filter((a) => !a.skipped);
  const sum = active.reduce((acc, a) => acc + a.score, 0);
  return Math.round(sum / active.length);
}

/**
 * Determine card type from total score.
 */
export function determineCardType(totalScore: number): CardTypeId {
  return getCardType(totalScore).id;
}

/**
 * Extract business category from P1 answer.
 */
export function getBusinessCategory(answers: QuizAnswers): BusinessCategory {
  return (answers.p1 as BusinessCategory) ?? "physical_products";
}

/**
 * Full scoring pipeline: answers -> complete result.
 */
export function calculateScores(answers: QuizAnswers) {
  const attributes = computeAttributes(answers);
  const totalScore = computeTotalScore(attributes);
  const cardType = determineCardType(totalScore);
  const businessCategory = getBusinessCategory(answers);

  return {
    attributes,
    totalScore,
    cardType,
    businessCategory,
  };
}
