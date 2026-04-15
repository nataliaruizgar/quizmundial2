"use client";

import { motion } from "framer-motion";

interface GradientBackgroundProps {
  colors: string[];
  intensity?: number;
  animated?: boolean;
}

const blobs = [
  { x: "10%", y: "20%", size: "40vw", delay: 0 },
  { x: "60%", y: "60%", size: "35vw", delay: 2 },
  { x: "80%", y: "10%", size: "30vw", delay: 4 },
];

export function GradientBackground({
  colors,
  intensity = 0.15,
  animated = true,
}: GradientBackgroundProps) {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0, opacity: intensity }}
      aria-hidden="true"
    >
      {blobs.map((blob, i) => {
        const color = colors[i % colors.length];

        if (!animated) {
          return (
            <div
              key={i}
              className="gradient-blob"
              style={{
                left: blob.x,
                top: blob.y,
                width: blob.size,
                height: blob.size,
                background: color,
              }}
            />
          );
        }

        return (
          <motion.div
            key={i}
            className="gradient-blob"
            style={{
              left: blob.x,
              top: blob.y,
              width: blob.size,
              height: blob.size,
              background: color,
            }}
            animate={{
              x: [0, 10, -8, 0],
              y: [0, -15, 10, 0],
              scale: [1, 1.05, 0.95, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: blob.delay,
              ease: "easeInOut" as const,
            }}
          />
        );
      })}
    </div>
  );
}
