"use client";

import { motion } from "framer-motion";

interface NovraLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

export default function NovraLogo({ className, size = "md", animated = true }: NovraLogoProps) {
  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-40 h-40",
    lg: "w-64 h-64",
    xl: "w-96 h-96",
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      initial={animated ? { opacity: 0, scale: 0.8 } : undefined}
      animate={animated ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.8 }}
    >
      {/* Glow background */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#ff2d92] via-[#9333ea] to-[#22d3ee] blur-[60px] opacity-50"
        animate={animated ? { opacity: [0.4, 0.8, 0.4], scale: [1, 1.1, 1] } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Logo container */}
      <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-1 shadow-2xl">
        <div className="w-full h-full rounded-3xl bg-[#1a1a2e] flex items-center justify-center overflow-hidden">
          {/* N Logo SVG */}
          <svg viewBox="0 0 100 100" className="w-3/4 h-3/4">
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#ff2d92" />
                <stop offset="100%" stopColor="#ff6bb3" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Stylized N with infinity loop feel */}
            <motion.path
              d="M20 75 L20 25 Q20 15 30 25 L50 55 Q55 62 60 55 L80 25 Q90 15 90 25 L90 75"
              fill="none"
              stroke="url(#logoGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              initial={animated ? { pathLength: 0 } : undefined}
              animate={animated ? { pathLength: 1 } : undefined}
              transition={animated ? { duration: 2, ease: "easeInOut" } : undefined}
            />

            {/* Decorative curve at bottom */}
            <motion.path
              d="M30 70 Q50 85 70 70"
              fill="none"
              stroke="url(#logoGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.6"
              initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
              animate={animated ? { pathLength: 1, opacity: 0.6 } : undefined}
              transition={animated ? { duration: 1.5, delay: 1, ease: "easeInOut" } : undefined}
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
