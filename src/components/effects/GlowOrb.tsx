"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowOrbProps {
  className?: string;
  color?: "pink" | "purple" | "cyan" | "mixed";
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
  blur?: "sm" | "md" | "lg";
}

export default function GlowOrb({
  className,
  color = "pink",
  size = "md",
  animate = true,
  blur = "lg",
}: GlowOrbProps) {
  const colorClasses = {
    pink: "bg-gradient-to-br from-[#ff2d92] to-[#ff6bb3]",
    purple: "bg-gradient-to-br from-[#9333ea] to-[#7c3aed]",
    cyan: "bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9]",
    mixed: "bg-gradient-to-br from-[#ff2d92] via-[#9333ea] to-[#22d3ee]",
  };

  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-64 h-64",
    lg: "w-96 h-96",
    xl: "w-[500px] h-[500px]",
  };

  const blurClasses = {
    sm: "blur-2xl",
    md: "blur-3xl",
    lg: "blur-[100px]",
  };

  return (
    <motion.div
      className={cn(
        "absolute rounded-full opacity-50",
        colorClasses[color],
        sizeClasses[size],
        blurClasses[blur],
        className
      )}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={
        animate
          ? {
              scale: [0.8, 1.1, 0.9, 1],
              opacity: [0.3, 0.5, 0.4, 0.5],
            }
          : { scale: 1, opacity: 0.5 }
      }
      transition={
        animate
          ? {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.5 }
      }
    />
  );
}
