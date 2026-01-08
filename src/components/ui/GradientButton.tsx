"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
}

export default function GradientButton({
  children,
  onClick,
  className,
  variant = "primary",
  size = "md",
  icon,
}: GradientButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#ff2d92] via-[#e91e8c] to-[#9333ea] text-white shadow-lg shadow-[#ff2d92]/25",
    secondary:
      "bg-gradient-to-r from-[#22d3ee] to-[#3b82f6] text-white shadow-lg shadow-[#22d3ee]/25",
    outline:
      "bg-transparent border-2 border-[#ff2d92] text-[#ff2d92] hover:bg-[#ff2d92]/10",
  };

  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "relative rounded-full font-semibold transition-all duration-300 overflow-hidden",
        "flex items-center justify-center gap-2",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
        animate={{ translateX: ["100%", "-100%"] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "linear",
        }}
      />

      {icon && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
