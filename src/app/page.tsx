"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          className="max-w-md w-full text-center space-y-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(218,59,43,0.08)",
              color: "var(--color-coral)",
            }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <span aria-hidden>⚽</span>
            <span>Mundial 2026</span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl font-display font-semibold tracking-tight leading-[1.05]"
            style={{ color: "var(--color-ink)" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            ¿Tu negocio está listo para el Mundial?
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg max-w-sm mx-auto leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
          >
            Responde 9 preguntas y recibe el diagnóstico de tu negocio con un
            plan claro para llegar preparado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="space-y-3"
          >
            <motion.div
              whileTap={{ scale: 0.98 }}
              className="inline-block w-full sm:w-auto"
            >
              <Link
                href="/quiz"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 text-sm font-medium px-8 py-3.5 rounded-full transition-[filter] duration-150 hover:brightness-[0.94]"
                style={{
                  background: "var(--color-coral)",
                  color: "#FFFFFF",
                }}
              >
                Empezar
              </Link>
            </motion.div>
            <p
              className="text-xs"
              style={{ color: "var(--color-ink-muted)" }}
            >
              Menos de 3 minutos · gratis · sin registro
            </p>
          </motion.div>
        </motion.div>
      </main>

      <footer className="w-full py-6 px-6">
        <div className="max-w-md mx-auto flex items-center justify-center gap-1.5">
          <span
            className="text-xs"
            style={{ color: "var(--color-ink-muted)", opacity: 0.7 }}
          >
            Una herramienta de
          </span>
          <a
            href="https://t1.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="T1"
            className="inline-flex hover:opacity-80 transition-opacity"
          >
            <svg
              viewBox="0 0 44.4 40.95"
              className="h-3 w-auto"
              fill="currentColor"
              style={{ color: "var(--color-coral)" }}
              aria-hidden="true"
            >
              <path d="M29.86,16.9h4.52c.15,0,.3.04.43.12,0,.02,0,.04,0,.07v22.38c0,.97.94,1.67,1.87,1.38h0s.03-.01.05-.02c2.11-.83,4.86-1.94,6.86-2.84.37-.15.8-.34.82-1.01v-19.9s0-.08,0-.11v-.07h0V3.27c0-.8-.65-1.46-1.46-1.46h-3.38c-.61,0-1.16.37-1.36.95-1.39,3.84-4.01,6.71-7.97,7.42-.18.03-.36.06-.55.08-.73.09-1.27.71-1.27,1.44v3.74c0,.8.65,1.46,1.46,1.46Z" />
              <path d="M35.82.32c-.19-.2-.46-.32-.75-.32H1.89C.85,0,0,.77,0,1.71v5.02c0,1.21.22,1.75,1.74,1.75h11.08c.29,0,.53.24.53.53v4.21s0,.03,0,.05v23.62c0,.52.36.94.84,1.15.99.42,4.36,2.08,5.49,2.68,1.44.76,3.15-.46,3.15-2.09V9.81c0-.07,0-.21,0-.21-.08-.38.05-.82.42-.97.09-.03.19-.05.3-.05h3.63s.02,0,.02,0c7.9-.77,8.71-6.87,8.78-7.57,0-.04,0-.08,0-.11v-.17c0-.16-.05-.31-.16-.42Z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
