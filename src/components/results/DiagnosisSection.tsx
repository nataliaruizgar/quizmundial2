"use client";

import { motion } from "framer-motion";
import type { GapContent, CardType } from "@/types/quiz";

interface DiagnosisSectionProps {
  gaps: GapContent[];
  cardType?: CardType;
  locked?: boolean;
}

export function DiagnosisSection({ gaps, cardType, locked = false }: DiagnosisSectionProps) {
  if (gaps.length === 0) return null;

  const accentColor = cardType?.gradientFrom ?? "#DA3B2B";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-2xl font-display font-extrabold text-foreground">
          {locked
            ? `Detectamos ${gaps.length} área${gaps.length > 1 ? "s" : ""} de oportunidad`
            : "Tu diagnóstico"}
        </h3>
        {!locked && (
          <p className="text-muted">
            Estas son las áreas donde tu negocio tiene más oportunidad de mejora
            antes del Mundial.
          </p>
        )}
      </div>

      <div className="space-y-4">
        {gaps.map((gap, index) => (
          <motion.div
            key={gap.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="bg-surface border border-border rounded-2xl p-6 space-y-4 shadow-sm overflow-hidden relative"
          >
            {/* Level color accent on left border */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
              style={{
                background: `linear-gradient(180deg, ${accentColor}, ${cardType?.gradientTo ?? accentColor})`,
              }}
            />
            <div className="flex items-start gap-3 pl-3">
              <span
                className="font-display font-extrabold text-lg shrink-0"
                style={{ color: accentColor }}
              >
                {index + 1}.
              </span>
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-foreground">
                  {gap.title}
                </h4>

                {locked ? (
                  /* Locked: blurred placeholder content */
                  <div className="relative">
                    <div className="select-none blur-[6px] pointer-events-none" aria-hidden>
                      <p className="text-muted text-sm leading-relaxed">
                        {gap.content.slice(0, 120)}...
                      </p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-medium text-muted/70 bg-surface/80 backdrop-blur-sm px-3 py-1 rounded-full border border-border">
                        🔒 Desbloquea con tu email
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Unlocked: full content */
                  <>
                    <p className="text-muted text-sm leading-relaxed">
                      {gap.content}
                    </p>
                    {gap.hasCta && gap.ctaLabel && gap.ctaUrl && (
                      <a
                        href={gap.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-coral hover:text-coral-light font-medium text-sm transition-colors"
                      >
                        {gap.ctaLabel} →
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
