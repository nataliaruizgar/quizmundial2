"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Map, CheckCircle2, type LucideIcon } from "lucide-react";
import type { GapContent, CardType } from "@/types/quiz";

const reportPills: { Icon: LucideIcon; label: string }[] = [
  { Icon: BarChart3, label: "Tu calificación" },
  { Icon: Map, label: "Qué te falta" },
  { Icon: CheckCircle2, label: "Pasos a seguir" },
];

interface UnlockSectionProps {
  gaps: GapContent[];
  cardType: CardType;
  sessionId: string;
  onSubmit?: (data: { email: string }) => void;
  onUnlock?: () => void;
}

export function UnlockSection({
  gaps,
  cardType,
  sessionId,
  onSubmit,
  onUnlock,
}: UnlockSectionProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    onSubmit?.({ email });
    setIsLoading(false);
    onUnlock?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-surface border border-border rounded-2xl px-6 py-8 shadow-sm"
    >
      {/* Title */}
      <h4 className="text-center text-lg font-display font-extrabold text-foreground">
        Recibe el informe completo de tu negocio
      </h4>

      {/* Subtitle */}
      <p className="text-center text-sm text-muted leading-relaxed mt-2.5">
        Tenemos el plan perfecto para que tu negocio{" "}
        <span className="inline">llegue listo al Mundial.</span>
      </p>

      {/* Report preview pills */}
      <div className="flex items-start justify-between px-4 mt-6">
        {reportPills.map((pill) => (
          <div
            key={pill.label}
            className="flex flex-col items-center gap-2 flex-1"
          >
            <pill.Icon className="w-6 h-6 text-coral" strokeWidth={1.75} aria-hidden />
            <span className="text-[11px] font-medium text-muted/60 whitespace-nowrap">
              {pill.label}
            </span>
          </div>
        ))}
      </div>

      {/* Unlock text */}
      <p className="text-xs text-muted/40 mt-6 mb-2">
        Desbloquéalo y recíbelo en tu correo
      </p>

      {/* Email + button */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          required
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/35 focus:outline-none focus:border-coral transition-colors text-base"
        />
        <button
          type="submit"
          disabled={!email || isLoading}
          className="w-full bg-foreground hover:bg-foreground/80 text-surface font-display font-bold py-3.5 rounded-xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed text-base"
        >
          {isLoading ? "Enviando..." : "Enviar mis resultados"}
        </button>
      </form>
    </motion.div>
  );
}
