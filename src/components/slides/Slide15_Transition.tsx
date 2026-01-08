"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { ArrowRight } from "lucide-react";

export default function Slide15_Transition() {
  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            COMO ISSO ACONTECE{" "}
            <span className="text-gradient">NA PR\u00c1TICA?</span>
          </h1>

          <motion.p
            className="text-xl text-white/60 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Agora voc\u00ea vai entender exatamente o que entregamos
            <br />e como cada pe\u00e7a se conecta para gerar resultado.
          </motion.p>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff2d92] to-[#9333ea] flex items-center justify-center"
              animate={{
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 20px rgba(255, 45, 146, 0.3)",
                  "0 0 40px rgba(255, 45, 146, 0.5)",
                  "0 0 20px rgba(255, 45, 146, 0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowRight className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
