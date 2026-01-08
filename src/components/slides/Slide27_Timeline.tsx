"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { Wrench, Target, Rocket, TrendingUp } from "lucide-react";

export default function Slide27_Timeline() {
  const phases = [
    {
      month: "M\u00caS 1",
      title: "ESTRUTURA\u00c7\u00c3O",
      icon: Wrench,
      color: "from-[#22d3ee] to-[#0ea5e9]",
      items: [
        "Configura\u00e7\u00e3o de campanhas",
        "Cria\u00e7\u00e3o dos primeiros criativos",
        "Ajuste de ICP e segmenta\u00e7\u00e3o",
        "Primeiros leads come\u00e7ando a chegar",
      ],
    },
    {
      month: "M\u00caS 2",
      title: "VALIDA\u00c7\u00c3O",
      icon: Target,
      color: "from-[#f59e0b] to-[#d97706]",
      items: [
        "Otimiza\u00e7\u00e3o dos criativos",
        "Teste de p\u00fablicos",
        "Ajuste fino do processo comercial",
        "Custo por lead come\u00e7ando a estabilizar",
      ],
    },
    {
      month: "M\u00caS 3",
      title: "ACELERA\u00c7\u00c3O",
      icon: Rocket,
      color: "from-[#ff2d92] to-[#e91e8c]",
      items: [
        "Escalada de or\u00e7amento nas campanhas validadas",
        "Aumento de volume mantendo qualidade",
        "Processo comercial rodando com consist\u00eancia",
        "Resultados previs\u00edveis",
      ],
    },
    {
      month: "M\u00caS 4-6",
      title: "ESCALA ESTRAT\u00c9GICA",
      icon: TrendingUp,
      color: "from-[#22c55e] to-[#16a34a]",
      items: [
        "Capta\u00e7\u00e3o previs\u00edvel e recorrente",
        "Time comercial afiado",
        "Crescimento sustent\u00e1vel",
        "ROI positivo e claro",
      ],
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-20 -left-20 opacity-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -right-20 opacity-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            O QUE <span className="text-gradient">ESPERAR</span> EM CADA FASE
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className="p-5 rounded-2xl glass relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              {/* Connector line */}
              {index < phases.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${phase.color} flex items-center justify-center`}
                >
                  <phase.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-white/50 text-xs">{phase.month}</span>
                  <h3 className="text-white font-bold text-sm">{phase.title}</h3>
                </div>
              </div>

              <ul className="space-y-2">
                {phase.items.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    className="text-white/60 text-xs flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 + itemIndex * 0.05 }}
                  >
                    <span className="text-[#22c55e]">\u2022</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-white/40 text-sm mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          M\u00eas 1 N\u00c3O \u00e9 explos\u00e3o de resultados. \u00c9 estrutura\u00e7\u00e3o. Seja honesto com as expectativas.
        </motion.p>
      </div>
    </div>
  );
}
