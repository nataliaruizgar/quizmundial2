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
  Laptop,
  MapPin,
  MessageCircle,
  Monitor,
  Package,
  RefreshCw,
  Shirt,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  UtensilsCrossed,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { OptionVisual, LucideIconName } from "@/types/quiz";
import type { QuestionTheme } from "@/data/quiz-theme";

const iconMap: Record<LucideIconName, LucideIcon> = {
  Package,
  Shirt,
  UtensilsCrossed,
  HeartPulse,
  Sparkles,
  Globe,
  Laptop,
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
  success: "#15803D",
  danger: "#B91C1C",
  warning: "#B45309",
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

/** Splits "Main text (paren detail)" into a primary span + smaller muted paren. */
function OptionLabel({ label }: { label: string }) {
  const match = label.match(/^(.*?)\s*(\([^)]*\))\s*$/);
  if (!match) return <>{label}</>;
  const [, main, paren] = match;
  return (
    <>
      {main}{" "}
      <span className="text-[12px] opacity-60 font-normal">{paren}</span>
    </>
  );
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
      <span
        className={size === "lg" ? "text-2xl leading-none" : "text-xl leading-none"}
      >
        {visual.value}
      </span>
    );
  }
  const Icon = iconMap[visual.name];
  const color = toneColor[visual.tone ?? "neutral"];
  return (
    <Icon
      size={size === "lg" ? 22 : 20}
      strokeWidth={1.75}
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
        whileTap={{
          scale: 0.98,
          transition: { type: "spring", stiffness: 500, damping: 22 },
        }}
        className="w-full h-full flex flex-col items-start gap-2 p-4 rounded-3xl border text-left transition-colors duration-150"
        style={{
          background: selected ? theme.optionSelectedBg : theme.optionBg,
          borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
          color: selected ? theme.optionSelectedText : theme.optionText,
        }}
      >
        <Visual visual={visual} size="lg" />
        <span className="text-sm font-medium leading-snug">{label}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{
        scale: 0.98,
        transition: { type: "spring", stiffness: 500, damping: 22 },
      }}
      className="w-full flex items-center gap-3 px-5 py-3.5 rounded-full border text-left transition-colors duration-150"
      style={{
        background: selected ? theme.optionSelectedBg : theme.optionBg,
        borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
        color: selected ? theme.optionSelectedText : theme.optionText,
      }}
    >
      <span className="shrink-0 flex items-center justify-center w-6">
        <Visual visual={visual} size="sm" />
      </span>
      <span className="text-[15px] font-medium leading-snug flex-1">
        <OptionLabel label={label} />
      </span>
      {multiSelect && (
        <div
          className="ml-auto shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors"
          style={{
            borderColor: selected ? theme.optionSelectedBorder : theme.optionBorder,
            background: selected ? theme.accentColor : "transparent",
          }}
        >
          {selected && (
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#FFFFFF"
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
