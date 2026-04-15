"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  Archive,
  CheckCircle2,
  ClipboardList,
  Globe,
  HeartPulse,
  HelpCircle,
  MapPin,
  MessageCircle,
  Monitor,
  Package,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Store,
  UtensilsCrossed,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { OptionVisual, LucideIconName } from "@/types/quiz";
import type { QuestionTheme } from "@/data/quiz-theme";

const iconMap: Record<LucideIconName, LucideIcon> = {
  Package,
  UtensilsCrossed,
  HeartPulse,
  Globe,
  Store,
  ShoppingCart,
  Monitor,
  Smartphone,
  MessageCircle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  MapPin,
  RefreshCw,
  AlertCircle,
  ClipboardList,
  Archive,
};

const toneColor: Record<
  NonNullable<Extract<OptionVisual, { kind: "icon" }>["tone"]>,
  string
> = {
  neutral: "currentColor",
  success: "#22c55e",
  danger: "#ef4444",
  warning: "#f59e0b",
};

interface OptionButtonProps {
  visual: OptionVisual;
  label: string;
  selected: boolean;
  onClick: () => void;
  multiSelect?: boolean;
  layout?: "card" | "list";
  theme: QuestionTheme;
}

function Visual({
  visual,
  size,
}: {
  visual: OptionVisual;
  size: "sm" | "lg";
}) {
  if (visual.kind === "emoji") {
    return (
      <span className={size === "lg" ? "text-4xl leading-none" : "text-2xl leading-none"}>
        {visual.value}
      </span>
    );
  }
  const Icon = iconMap[visual.name];
  const color = toneColor[visual.tone ?? "neutral"];
  return (
    <Icon
      size={size === "lg" ? 32 : 24}
      strokeWidth={2}
      style={{ color }}
      aria-hidden
    />
  );
}

export function OptionButton({
  visual,
  label,
  selected,
  onClick,
  multiSelect = false,
  layout = "list",
  theme,
}: OptionButtonProps) {
  if (layout === "card") {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
        whileHover={{
          scale: 1.03,
          y: -2,
          transition: { type: "spring", stiffness: 400, damping: 20 },
        }}
        className="w-full h-full flex flex-col items-start gap-3 p-5 rounded-2xl border-2 text-left transition-[box-shadow,border-color,background] duration-200 backdrop-blur-sm hover:shadow-lg"
        style={{
          background: selected ? theme.optionSelectedBg : theme.optionBg,
          borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
          color: selected ? theme.optionSelectedText : theme.optionText,
          boxShadow: selected
            ? `0 8px 24px ${theme.accentColor}33`
            : undefined,
        }}
      >
        <Visual visual={visual} size="lg" />
        <span className="text-sm font-light leading-snug">{label}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.96, transition: { type: "spring", stiffness: 500, damping: 18 } }}
      whileHover={{
        scale: 1.015,
        x: 2,
        transition: { type: "spring", stiffness: 400, damping: 20 },
      }}
      className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-[box-shadow,border-color,background] duration-200 backdrop-blur-sm"
      style={{
        background: selected ? theme.optionSelectedBg : theme.optionBg,
        borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
        color: selected ? theme.optionSelectedText : theme.optionText,
        boxShadow: selected
          ? `0 6px 20px ${theme.accentColor}33`
          : undefined,
      }}
    >
      <span className="shrink-0 flex items-center justify-center w-8">
        <Visual visual={visual} size="sm" />
      </span>
      <span className="text-base font-light leading-snug flex-1">{label}</span>
      {multiSelect && (
        <div
          className="ml-auto shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all"
          style={{
            borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
            background: selected ? theme.accentColor : "transparent",
          }}
        >
          {selected && (
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke={theme.gradientFrom}
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      )}
    </motion.button>
  );
}
