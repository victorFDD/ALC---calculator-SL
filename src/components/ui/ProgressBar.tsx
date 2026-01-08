"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  className?: string;
}

export default function ProgressBar({ progress, className }: ProgressBarProps) {
  return (
    <div className={`fixed top-0 left-0 right-0 h-1 z-50 bg-black/30 ${className}`}>
      <motion.div
        className="h-full bg-gradient-to-r from-[#ff2d92] via-[#e91e8c] to-[#9333ea]"
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* Glow effect */}
      <motion.div
        className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white/50 to-transparent"
        style={{ right: `${100 - progress}%` }}
      />
    </div>
  );
}
