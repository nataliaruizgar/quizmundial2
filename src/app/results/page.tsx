"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useQuizState } from "@/hooks/useQuizState";
import { PlayerCard } from "@/components/results/PlayerCard";
import { DiagnosisSection } from "@/components/results/DiagnosisSection";
import { ShareButtons } from "@/components/results/ShareButtons";
import { UnlockSection } from "@/components/results/UnlockSection";
import { GradientBackground } from "@/components/ui/GradientBackground";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

export default function ResultsPage() {
  const router = useRouter();
  const {
    isComplete,
    totalScore,
    attributes,
    cardType,
    businessCategory,
    gaps,
    sessionId,
  } = useQuizState();

  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!isComplete || !totalScore) {
      router.push("/");
    }
  }, [isComplete, totalScore, router]);

  if (!isComplete || !totalScore || !attributes || !cardType || !businessCategory || !gaps) {
    return null;
  }

  const quizUrl = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div className="min-h-dvh bg-background text-foreground relative overflow-hidden">
      <GradientBackground
        colors={[cardType.gradientFrom, cardType.gradientTo]}
        intensity={0.08}
        animated
      />
      <GrainOverlay />

      {/* Header */}
      <header className="w-full py-4 px-6 relative z-1">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <span className="text-xs text-muted tracking-widest uppercase">
            Tu resultado
          </span>
          <button
            type="button"
            onClick={() => {
              useQuizState.getState().reset();
              router.push("/");
            }}
            className="text-xs text-muted hover:text-foreground transition-colors"
          >
            Hacer de nuevo
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-6 sm:space-y-10 relative z-1">
        {/* 1. Card type name — ABOVE the card, big and bold */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground">
            {cardType.name}
          </h2>
        </motion.section>

        {/* 2. Player Card */}
        <section>
          <PlayerCard
            totalScore={totalScore}
            attributes={attributes}
            cardType={cardType}
            businessCategory={businessCategory}
          />
        </section>

        {/* 3. Tone message — below card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <p className="text-muted text-base leading-relaxed max-w-[300px] mx-auto text-balance">{cardType.tone}</p>
        </motion.section>

        {/* 4. Compact unlock section (gaps pills + email) */}
        {!unlocked && gaps.length > 0 && (
          <section>
            <UnlockSection
              gaps={gaps}
              cardType={cardType}
              sessionId={sessionId ?? ""}
              onUnlock={() => setUnlocked(true)}
            />
          </section>
        )}

        {/* 5. Share buttons — below unlock section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ShareButtons
            quizUrl={quizUrl}
            score={totalScore}
            cardName={cardType.name}
          />
        </motion.section>

        {/* 6. AFTER UNLOCK: Full diagnosis + CTA */}
        {unlocked && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface border border-border rounded-2xl p-5 text-center space-y-1.5 shadow-sm"
            >
              <span className="text-2xl">✅</span>
              <h4 className="text-sm font-semibold text-foreground">Diagnóstico desbloqueado</h4>
              <p className="text-muted text-xs">
                También lo recibirás por correo.
              </p>
            </motion.div>

            <section>
              <DiagnosisSection gaps={gaps} cardType={cardType} locked={false} />
            </section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-4"
            >
              <a
                href="https://t1.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full sm:w-auto bg-coral hover:bg-coral-light text-white font-display font-bold py-4 px-10 rounded-xl transition-all duration-200 shadow-lg shadow-coral/20 text-base"
              >
                Visita T1 y prepara tu negocio →
              </a>
              <p className="text-xs text-muted/50">
                También te enviamos el diagnóstico completo a tu correo.
              </p>
            </motion.section>
          </>
        )}

        {/* Footer */}
        <footer className="py-8 border-t border-border">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs text-muted">Una herramienta de</span>
            <a
              href="https://t1.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="T1"
              className="inline-flex hover:opacity-80 transition-opacity"
            >
              <svg
                viewBox="0 0 44.4 40.95"
                className="h-3.5 w-auto"
                fill="currentColor"
                style={{ color: "#d93a26" }}
                aria-hidden="true"
              >
                <path d="M29.86,16.9h4.52c.15,0,.3.04.43.12,0,.02,0,.04,0,.07v22.38c0,.97.94,1.67,1.87,1.38h0s.03-.01.05-.02c2.11-.83,4.86-1.94,6.86-2.84.37-.15.8-.34.82-1.01v-19.9s0-.08,0-.11v-.07h0V3.27c0-.8-.65-1.46-1.46-1.46h-3.38c-.61,0-1.16.37-1.36.95-1.39,3.84-4.01,6.71-7.97,7.42-.18.03-.36.06-.55.08-.73.09-1.27.71-1.27,1.44v3.74c0,.8.65,1.46,1.46,1.46Z" />
                <path d="M35.82.32c-.19-.2-.46-.32-.75-.32H1.89C.85,0,0,.77,0,1.71v5.02c0,1.21.22,1.75,1.74,1.75h11.08c.29,0,.53.24.53.53v4.21s0,.03,0,.05v23.62c0,.52.36.94.84,1.15.99.42,4.36,2.08,5.49,2.68,1.44.76,3.15-.46,3.15-2.09V9.81c0-.07,0-.21,0-.21-.08-.38.05-.82.42-.97.09-.03.19-.05.3-.05h3.63s.02,0,.02,0c7.9-.77,8.71-6.87,8.78-7.57,0-.04,0-.08,0-.11v-.17c0-.16-.05-.31-.16-.42Z" />
              </svg>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
