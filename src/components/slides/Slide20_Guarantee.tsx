"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Shield, Check } from "lucide-react";

export default function Slide20_Guarantee() {
  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <SparkleEffect count={15} />

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Shield icon */}
          <motion.div
            className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-[#22c55e] to-[#16a34a] flex items-center justify-center"
            animate={{
              boxShadow: [
                "0 0 30px rgba(34, 197, 94, 0.3)",
                "0 0 60px rgba(34, 197, 94, 0.5)",
                "0 0 30px rgba(34, 197, 94, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Shield className="w-12 h-12 text-white" />
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            GARANTIA DE <span className="text-[#22c55e]">90 DIAS</span>
          </h1>

          <motion.p
            className="text-lg text-white/70 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Se ao implementar o{" "}
            <span className="text-gradient font-semibold">M\u00e9todo Fluxo Est\u00e9tico\u00ae</span>{" "}
            n\u00e3o conseguirmos melhorar seus resultados atuais{" "}
            <span className="text-white font-semibold">OU</span> n\u00e3o entregarmos tudo
            que est\u00e1 detalhado nesta proposta comercial...
          </motion.p>
        </motion.div>

        <motion.div
          className="p-8 rounded-3xl bg-gradient-to-br from-[#22c55e]/20 to-[#16a34a]/10 border-2 border-[#22c55e]/50 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#22c55e] mb-2">
            Devolveremos 100% do investimento
          </h2>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/80 text-lg">
            Esse \u00e9 o nosso compromisso com a entrega e com o crescimento real da
            sua cl\u00ednica.
            <br />
            <span className="text-gradient font-semibold">
              N\u00e3o \u00e9 risco compartilhado. \u00c9 risco zero para voc\u00ea.
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
