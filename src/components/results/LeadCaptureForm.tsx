"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface LeadCaptureFormProps {
  sessionId: string;
  onSubmit?: (data: { email: string; name?: string; whatsapp?: string }) => void;
  onUnlock?: () => void;
}

export function LeadCaptureForm({ sessionId, onSubmit, onUnlock }: LeadCaptureFormProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [showOptional, setShowOptional] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    onSubmit?.({ email, name: name || undefined, whatsapp: whatsapp || undefined });
    setSubmitted(true);
    setIsLoading(false);
    onUnlock?.();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface border border-border rounded-2xl p-6 text-center space-y-3 shadow-sm"
      >
        <span className="text-4xl">✅</span>
        <h4 className="text-lg font-semibold text-foreground">¡Listo!</h4>
        <p className="text-muted text-sm">
          Tu diagnóstico completo está desbloqueado. También lo recibirás por correo.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-surface border-2 border-coral/20 rounded-2xl p-6 space-y-5 shadow-lg shadow-coral/5"
    >
      {/* Value proposition */}
      <div className="space-y-3">
        <h4 className="text-xl font-display font-extrabold text-foreground">
          Desbloquea tu diagnóstico completo
        </h4>
        <ul className="space-y-2 text-sm text-muted">
          <li className="flex items-start gap-2">
            <span className="text-coral mt-0.5">✓</span>
            <span>Recomendaciones personalizadas para tu negocio</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-coral mt-0.5">✓</span>
            <span>Datos verificados de tu industria en México</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-coral mt-0.5">✓</span>
            <span>Plan de acción antes del Mundial 2026</span>
          </li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          required
          placeholder="Tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-coral transition-colors text-base"
        />

        {/* Optional fields — collapsed by default to reduce friction */}
        {showOptional ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="Tu nombre (opcional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-coral transition-colors"
            />
            <input
              type="tel"
              placeholder="Tu WhatsApp (opcional)"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-coral transition-colors"
            />
          </motion.div>
        ) : (
          <button
            type="button"
            onClick={() => setShowOptional(true)}
            className="text-xs text-muted/60 hover:text-muted transition-colors"
          >
            + Agregar nombre y WhatsApp (opcional)
          </button>
        )}

        <button
          type="submit"
          disabled={!email || isLoading}
          className="w-full bg-coral hover:bg-coral-light text-white font-display font-bold py-3.5 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-coral/20 text-base"
        >
          {isLoading ? "Desbloqueando..." : "Desbloquear mi diagnóstico →"}
        </button>
      </form>

      <p className="text-xs text-muted/50 text-center">
        Sin spam. Solo tu diagnóstico personalizado.
      </p>
    </motion.div>
  );
}
