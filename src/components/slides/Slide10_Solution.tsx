"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Target, Diamond, Zap, ArrowRight } from "lucide-react";

export default function Slide10_Solution() {
  const pillars = [
    {
      icon: Target,
      title: "POSICIONAMENTO ESTRAT\u00c9GICO",
      description: "Sua cl\u00ednica vista como autoridade premium na regi\u00e3o",
      color: "from-[#ff2d92] to-[#e91e8c]",
    },
    {
      icon: Diamond,
      title: "CAPTA\u00c7\u00c3O QUALIFICADA",
      description: "Leads prontos para agendar chegando todos os dias",
      color: "from-[#9333ea] to-[#7c3aed]",
    },
    {
      icon: Zap,
      title: "CONVERS\u00c3O COMERCIAL AFIADA",
      description: "Time preparado, processo blindado, nada se perde",
      color: "from-[#22d3ee] to-[#0ea5e9]",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <GlowOrb color="purple" size="md" className="top-20 -right-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -left-20" />
      <SparkleEffect count={15} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22c55e]/20 text-[#22c55e] text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            A Solu\u00e7\u00e3o
          </motion.div>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            M\u00c9TODO{" "}
            <span className="text-gradient">FLUXO EST\u00c9TICO\u00ae</span>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            O \u00fanico sistema completo que revoluciona cl\u00ednicas de est\u00e9tica em 3
            frentes simult\u00e2neas
          </p>
        </motion.div>

        {/* Circular diagram representation */}
        <div className="relative flex justify-center items-center py-8">
          {/* Center circle */}
          <motion.div
            className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#ff2d92]/30 to-[#9333ea]/30 border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Pillars arranged in a triangle */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
              >
                <div className="w-64 p-6 rounded-2xl glass text-center">
                  <motion.div
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-4`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(255, 45, 146, 0.3)",
                        "0 0 40px rgba(255, 45, 146, 0.5)",
                        "0 0 20px rgba(255, 45, 146, 0.3)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <pillar.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-white font-bold text-sm mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-white/50 text-xs">{pillar.description}</p>
                </div>

                {/* Connector arrows */}
                {index < pillars.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-7 top-1/2 -translate-y-1/2 w-6 h-6 text-[#ff2d92]/50" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#ff2d92]/10 to-[#9333ea]/10 border border-[#ff2d92]/20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-white/90 text-lg">
            <span className="text-gradient font-semibold">Resultado:</span>{" "}
            Crescimento previs\u00edvel e escal\u00e1vel enquanto sua concorr\u00eancia continua
            dependendo de indica\u00e7\u00e3o.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
