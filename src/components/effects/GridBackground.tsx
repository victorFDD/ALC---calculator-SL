"use client";

import { motion } from "framer-motion";

interface GridBackgroundProps {
  className?: string;
  showGradient?: boolean;
}

export default function GridBackground({ className, showGradient = true }: GridBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 45, 146, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 45, 146, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff2d92] to-transparent opacity-30"
        initial={{ top: "-2px" }}
        animate={{ top: "100%" }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Corner accents */}
      <svg className="absolute top-0 left-0 w-32 h-32 text-[#ff2d92] opacity-20">
        <path d="M0 32 L0 0 L32 0" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="absolute top-0 right-0 w-32 h-32 text-[#ff2d92] opacity-20">
        <path d="M32 0 L0 0 L0 32" fill="none" stroke="currentColor" strokeWidth="1" transform="translate(32, 0) scale(-1, 1)" />
      </svg>
      <svg className="absolute bottom-0 left-0 w-32 h-32 text-[#ff2d92] opacity-20">
        <path d="M0 0 L0 32 L32 32" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="absolute bottom-0 right-0 w-32 h-32 text-[#ff2d92] opacity-20">
        <path d="M32 32 L0 32 L0 0" fill="none" stroke="currentColor" strokeWidth="1" transform="translate(32, 32) scale(-1, -1)" />
      </svg>

      {/* Gradient overlays */}
      {showGradient && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
          <div className="absolute inset-0 bg-gradient-radial opacity-50" />
        </>
      )}
    </div>
  );
}
