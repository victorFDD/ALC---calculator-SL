"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";

export default function Slide22_PlansIntro() {
  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <SparkleEffect count={10} />

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-8xl md:text-9xl font-bold text-gradient mb-6"
            animate={{
              textShadow: [
                "0 0 20px rgba(255, 45, 146, 0.3)",
                "0 0 40px rgba(255, 45, 146, 0.5)",
                "0 0 20px rgba(255, 45, 146, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            3
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            FORMAS DE <span className="text-gradient">COME\u00c7AR</span>
          </h1>

          <motion.p
            className="text-xl text-white/60"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Criamos 3 planos diferentes porque entendemos que cada cl\u00ednica est\u00e1
            em um momento \u00fanico de crescimento.
          </motion.p>

          <motion.p
            className="text-lg text-white/80 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Vou mostrar os 3 para voc\u00ea identificar qual faz mais sentido{" "}
            <span className="text-gradient font-semibold">para o seu momento atual</span>.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
