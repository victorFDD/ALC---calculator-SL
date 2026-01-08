"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { AlertTriangle } from "lucide-react";

export default function Slide07_Risk() {
  const risks = [
    {
      title: "Perder foco no que realmente gera lucro",
      description: "Tempo desperdi\u00e7ado testando mil estrat\u00e9gias sem dire\u00e7\u00e3o",
    },
    {
      title: "Perder espa\u00e7o para concorrentes mais preparados",
      description: "Enquanto voc\u00ea testa, outros est\u00e3o escalando com m\u00e9todo",
    },
    {
      title: "Queimar dinheiro sem estrat\u00e9gia clara",
      description: "Investimento sem expertise = preju\u00edzo garantido",
    },
    {
      title: "Frustrar sua equipe e a si mesmo",
      description: "Equipe desmotivada, voc\u00ea exausto, resultados frustrantes",
    },
    {
      title: "Agenda cheia de 'curiosos' que n\u00e3o fecham",
      description: "Baixa convers\u00e3o porque o processo de capta\u00e7\u00e3o est\u00e1 furado",
    },
  ];

  return (
    <div className="slide-container relative overflow-hidden">
      {/* Dark red gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0808] via-[#2d0a0a] to-[#1a1a2e]" />
      <div className="absolute inset-0 bg-gradient-radial from-red-900/20 to-transparent" />

      {/* Background effects */}
      <GlowOrb color="pink" size="md" className="top-20 right-20 opacity-20" />

      {/* Animated warning icon */}
      <motion.div
        className="absolute top-10 right-10 text-red-500/20"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <AlertTriangle className="w-32 h-32" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            O RISCO DE{" "}
            <span className="text-red-500">TENTAR RESOLVER SOZINHO</span>
          </h1>
        </motion.div>

        <div className="space-y-4">
          {risks.map((risk, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-5 rounded-xl bg-red-950/30 border border-red-800/30 backdrop-blur-sm"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
              whileHover={{
                scale: 1.02,
                backgroundColor: "rgba(127, 29, 29, 0.4)",
              }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{risk.title}</h3>
                <p className="text-white/50 text-sm">{risk.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-red-950/50 to-orange-950/50 border border-red-800/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-white/90 text-lg text-center">
            A pergunta n\u00e3o \u00e9 &quot;se&quot; sua cl\u00ednica precisa de um sistema.
            <br />
            <span className="text-gradient font-semibold">
              A pergunta \u00e9: quanto tempo e dinheiro voc\u00ea ainda vai perder descobrindo
              isso?
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
