"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IdCard, BarChart3, Target, type LucideIcon } from "lucide-react";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

export default function LandingPage() {
  return (
    <div
      className="flex flex-col min-h-screen relative overflow-hidden"
      style={{ background: "#004D35" }}
    >
      {/* Mexican palette blobs: oro maíz dominante + rosa mexicano acento */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full"
        style={{
          background: "radial-gradient(circle, #F6BD16 0%, transparent 65%)",
          opacity: 0.32,
          filter: "blur(70px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -right-40 w-[520px] h-[520px] rounded-full"
        style={{
          background: "radial-gradient(circle, #E4007C 0%, transparent 65%)",
          opacity: 0.22,
          filter: "blur(80px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-20 w-[360px] h-[360px] rounded-full"
        style={{
          background: "radial-gradient(circle, #0B9E57 0%, transparent 65%)",
          opacity: 0.25,
          filter: "blur(80px)",
        }}
      />

      <GrainOverlay />

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-1">
        <motion.div
          className="max-w-2xl w-full text-center space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          {/* Title */}
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold leading-[0.95] tracking-tight text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            ¿Tu negocio
            <br />
            está listo
            <br />
            <span style={{ color: "#F6BD16" }}>para el Mundial?</span>
          </motion.h1>

          {/* Subtitle — outcome-focused promise */}
          <motion.p
            className="text-lg sm:text-xl text-white/70 max-w-md mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Recibe el diagnóstico completo de tu negocio y el plan exacto para llegar listo al Mundial.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, type: "spring" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block"
          >
            <Link
              href="/quiz"
              className="group inline-flex items-center gap-3 font-display font-bold text-lg px-10 py-4 rounded-full transition-all duration-300"
              style={{
                background: "#F6BD16",
                color: "#1A0F00",
                boxShadow: "0 10px 30px rgba(246, 189, 22, 0.45)",
              }}
            >
              <span>Empezar</span>
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
          </motion.div>

          {/* Benefits — what you get */}
          <motion.div
            className="flex flex-wrap items-stretch justify-center gap-3 pt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {([
              { Icon: IdCard, title: "Tu Carta", sub: "de Jugador" },
              { Icon: BarChart3, title: "Diagnóstico", sub: "personalizado" },
              { Icon: Target, title: "Plan", sub: "de acción" },
            ] as { Icon: LucideIcon; title: string; sub: string }[]).map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1, type: "spring", stiffness: 300 }}
                className="flex flex-col items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-3.5 min-w-[96px]"
              >
                <b.Icon className="w-6 h-6" strokeWidth={1.75} style={{ color: "#F6BD16" }} aria-hidden />
                <span className="text-xs font-display font-bold text-white leading-tight text-center">
                  {b.title}
                </span>
                <span className="text-[10px] text-white/50 leading-tight text-center">
                  {b.sub}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-6 relative z-1">
        <div className="max-w-2xl mx-auto flex items-center justify-center gap-2">
          <span className="text-xs text-white/60">Una herramienta de</span>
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
    </div>
  );
}
