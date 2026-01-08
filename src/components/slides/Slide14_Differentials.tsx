"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import Card from "@/components/ui/Card";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Diamond, Handshake, Zap, Shield } from "lucide-react";

export default function Slide14_Differentials() {
  const differentials = [
    {
      icon: Diamond,
      title: "ESPECIALIZA\u00c7\u00c3O EXCLUSIVA",
      description:
        "100% focados em est\u00e9tica. N\u00e3o atendemos 50 nichos, dominamos profundamente apenas o seu.",
      color: "from-[#ff2d92] to-[#e91e8c]",
    },
    {
      icon: Handshake,
      title: "ACOMPANHAMENTO ESTRAT\u00c9GICO REAL",
      description:
        "N\u00e3o \u00e9 'entrega e tchau'. Reuni\u00f5es peri\u00f3dicas, ajustes constantes, parceria de crescimento.",
      color: "from-[#9333ea] to-[#7c3aed]",
    },
    {
      icon: Zap,
      title: "EXECU\u00c7\u00c3O SEM COMPLICA\u00c7\u00c3O",
      description:
        "Voc\u00ea n\u00e3o precisa entender de Meta Ads ou algoritmos. Apenas precisa gravar procedimentos. N\u00f3s cuidamos do resto.",
      color: "from-[#22d3ee] to-[#0ea5e9]",
    },
    {
      icon: Shield,
      title: "METODOLOGIA VALIDADA +2 ANOS",
      description:
        "N\u00e3o \u00e9 teste, n\u00e3o \u00e9 experimento. \u00c9 um sistema j\u00e1 comprovado em 35+ cl\u00ednicas.",
      color: "from-[#22c55e] to-[#16a34a]",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <SparkleEffect count={10} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            POR QUE A <span className="text-gradient">NOVRA</span> \u00c9 DIFERENTE
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {differentials.map((diff, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              <Card variant="glow" className="h-full">
                <motion.div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${diff.color} flex items-center justify-center mb-4`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <diff.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {diff.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {diff.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
