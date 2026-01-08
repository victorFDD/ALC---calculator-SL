"use client";

import { motion } from "framer-motion";
import NovraLogo from "@/components/ui/NovraLogo";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";

export default function Slide01_Opening() {
  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background orbs */}
      <GlowOrb
        color="pink"
        size="xl"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <GlowOrb
        color="purple"
        size="lg"
        className="-top-32 -right-32"
        blur="lg"
      />
      <GlowOrb
        color="cyan"
        size="md"
        className="-bottom-20 -left-20"
        blur="lg"
      />

      {/* Sparkle effects */}
      <SparkleEffect count={15} />

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <NovraLogo size="xl" animated />

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-light text-white/80 tracking-wide">
            NOVRA SOLUTIONS
          </h1>
          <p className="text-white/40 text-sm mt-2 tracking-widest uppercase">
            Aceleradora de Cl\u00ednicas de Est\u00e9tica
          </p>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 left-8 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        /novrasolutions
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        2026
      </motion.div>
    </div>
  );
}
