"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import Card from "@/components/ui/Card";

export default function Slide11_FourPillars() {
  const pillars = [
    {
      number: "01",
      title: "POSICIONAMENTO DIGITAL",
      description:
        "Comunica\u00e7\u00e3o que diferencia, criativos que param o scroll, Instagram estrat\u00e9gico que gera reconhecimento",
      color: "from-[#ff2d92] to-[#e91e8c]",
    },
    {
      number: "02",
      title: "MATRIZ DE ICP",
      description:
        "Identifica\u00e7\u00e3o cir\u00fargica do paciente ideal, segmenta\u00e7\u00e3o avan\u00e7ada, mensagem certeira",
      color: "from-[#9333ea] to-[#7c3aed]",
    },
    {
      number: "03",
      title: "TR\u00c1FEGO PAGO INTELIGENTE",
      description:
        "Funil estrat\u00e9gico com filtros de qualifica\u00e7\u00e3o, capta\u00e7\u00e3o de leads + autoridade simult\u00e2neas",
      color: "from-[#22d3ee] to-[#0ea5e9]",
    },
    {
      number: "04",
      title: "PROCESSO COMERCIAL EFICIENTE",
      description:
        "CRM estruturado, cad\u00eancia otimizada, follow-ups que convertem, time confiante",
      color: "from-[#f59e0b] to-[#d97706]",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="-top-20 left-1/4" />
      <GlowOrb color="purple" size="md" className="bottom-20 right-1/4" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            ESTRUTURA: A <span className="text-gradient">BASE DO RESULTADO</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              <Card variant="glow" className="h-full">
                <div className="flex items-start gap-4">
                  <div
                    className={`px-4 py-2 rounded-xl bg-gradient-to-br ${pillar.color} font-bold text-white text-xl`}
                  >
                    {pillar.number}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
