"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
}

export default function SlideNavigation({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  onGoToSlide,
}: SlideNavigationProps) {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Navigation buttons */}
      <button
        onClick={onPrevious}
        disabled={currentSlide === 0}
        className={cn(
          "w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300",
          currentSlide === 0
            ? "opacity-30 cursor-not-allowed"
            : "hover:bg-[#ff2d92]/20 hover:border-[#ff2d92]/50"
        )}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Progress indicators */}
      <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => onGoToSlide(index)}
            className={cn(
              "transition-all duration-300",
              index === currentSlide
                ? "w-8 h-2 bg-gradient-to-r from-[#ff2d92] to-[#9333ea] rounded-full"
                : "w-2 h-2 bg-white/30 rounded-full hover:bg-white/50"
            )}
          />
        ))}

        <span className="ml-2 text-sm text-white/50 font-mono">
          {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
        </span>
      </div>

      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className={cn(
          "w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300",
          currentSlide === totalSlides - 1
            ? "opacity-30 cursor-not-allowed"
            : "hover:bg-[#ff2d92]/20 hover:border-[#ff2d92]/50"
        )}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </motion.div>
  );
}
