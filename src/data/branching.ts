import type { BusinessCategory, QuizAnswers } from "@/types/quiz";

/**
 * Branching matrix: determines which question IDs to skip
 * based on the business category (P1) and conditional answers.
 */

/** Static skips based solely on P1 business category */
const staticSkips: Record<BusinessCategory, string[]> = {
  physical_products: [],
  food_beverage: [], // P4b shown; P5/P6 conditional on P4b answer
  health_wellness: [],
  digital: ["p4b", "p5", "p6"], // No shipping, no inventory, no P4b filter
};

/** Questions only shown for specific categories */
const categoryOnlyQuestions: Record<string, BusinessCategory[]> = {
  p4b: ["food_beverage"], // P4b only appears for food/beverage
};

/**
 * Compute the list of question IDs to SKIP given the current answers.
 * Called dynamically as answers change (P1 and P4b affect the sequence).
 */
export function getSkippedQuestionIds(answers: QuizAnswers): Set<string> {
  const category = (answers.p1 as BusinessCategory) ?? "physical_products";
  const skipped = new Set<string>(staticSkips[category]);

  // P4b is only for food_beverage; skip for everyone else
  if (category !== "food_beverage") {
    skipped.add("p4b");
  }

  // For food_beverage: if P4b answered "no_perishable", skip P5 and P6
  if (category === "food_beverage" && answers.p4b === "no_perishable") {
    skipped.add("p5");
    skipped.add("p6");
  }

  return skipped;
}

/**
 * Returns whether ENV and INV attributes should be included in scoring.
 * They are excluded when P5/P6 are skipped.
 */
export function shouldIncludeShippingAttributes(answers: QuizAnswers): boolean {
  const skipped = getSkippedQuestionIds(answers);
  return !skipped.has("p5");
}
