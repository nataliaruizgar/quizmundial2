import type { QuizAnswers, GapContent } from "@/types/quiz";
import { gapDefinitions } from "@/data/gaps";
import { getSkippedQuestionIds } from "@/data/branching";

interface GapRule {
  gapId: string;
  /** Returns true if this gap is detected based on the answers */
  detect: (answers: QuizAnswers) => boolean;
  /** IDs of mutually exclusive gaps (if this triggers, skip those) */
  excludes?: string[];
  /** Question IDs this rule depends on — rule is skipped if any are skipped */
  dependsOn?: string[];
}

const gapRules: GapRule[] = [
  {
    gapId: "social_only",
    detect: (a) => {
      const p2 = Array.isArray(a.p2) ? a.p2 : [];
      const hasSocialOrWhatsapp =
        p2.includes("social_media") || p2.includes("whatsapp");
      const hasStoreOrMarketplace =
        p2.includes("own_store") || p2.includes("marketplaces");
      return hasSocialOrWhatsapp && !hasStoreOrMarketplace;
    },
    excludes: ["no_online_store"],
  },
  {
    gapId: "no_online_store",
    detect: (a) => {
      const p2 = Array.isArray(a.p2) ? a.p2 : [];
      return !p2.includes("own_store");
    },
  },
  {
    gapId: "no_intl_cards",
    detect: (a) => a.p4 !== "intl_and_national",
  },
  {
    gapId: "no_shipping",
    detect: (a) => a.p5 === "local_only",
    dependsOn: ["p5"],
  },
  {
    gapId: "no_stock",
    detect: (a) => a.p6 === "would_run_out",
    dependsOn: ["p6"],
  },
  {
    gapId: "no_client_db",
    detect: (a) => a.p7 === "no_way",
  },
  {
    gapId: "not_on_google",
    detect: (a) => a.p3 === "unsure" || a.p3 === "no",
  },
  {
    gapId: "no_sat",
    detect: (a) => a.p8 === "no",
  },
  {
    gapId: "no_invoices",
    detect: (a) => a.p9 === "no",
  },
];

/**
 * Detect gaps from quiz answers. Returns max 3, prioritized by urgency.
 * Rules are in priority order. Mutual exclusions are respected.
 */
export function detectGaps(answers: QuizAnswers): GapContent[] {
  const detected: GapContent[] = [];
  const excluded = new Set<string>();
  const skippedQuestions = getSkippedQuestionIds(answers);

  for (const rule of gapRules) {
    if (detected.length >= 3) break;
    if (excluded.has(rule.gapId)) continue;

    // Skip rules that depend on questions the user never saw
    if (rule.dependsOn?.some((qId) => skippedQuestions.has(qId))) continue;

    if (rule.detect(answers)) {
      const gap = gapDefinitions.find((g) => g.id === rule.gapId);
      if (gap) {
        detected.push(gap);
        if (rule.excludes) {
          rule.excludes.forEach((id) => excluded.add(id));
        }
      }
    }
  }

  return detected;
}
