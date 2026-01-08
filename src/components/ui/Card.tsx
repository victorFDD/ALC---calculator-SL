"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "glow" | "gradient" | "glass";
  hover?: boolean;
  delay?: number;
}

export default function Card({
  children,
  className,
  variant = "default",
  hover = true,
  delay = 0,
}: CardProps) {
  const variantClasses = {
    default: "bg-[#1a1a2e] border border-white/5",
    glow: "bg-[#1a1a2e] border border-[#ff2d92]/30 shadow-lg shadow-[#ff2d92]/10",
    gradient:
      "bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#1a1a2e] border border-white/10",
    glass: "glass",
  };

  return (
    <motion.div
      className={cn(
        "rounded-2xl p-6 relative overflow-hidden",
        variantClasses[variant],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={
        hover
          ? {
              scale: 1.02,
              boxShadow: "0 0 40px rgba(255, 45, 146, 0.15)",
            }
          : undefined
      }
    >
      {/* Gradient border effect for glow variant */}
      {variant === "glow" && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#ff2d92]/20 via-transparent to-[#9333ea]/20 opacity-0 hover:opacity-100 transition-opacity duration-500" />
      )}

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
