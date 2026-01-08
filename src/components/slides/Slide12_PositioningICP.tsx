"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { Target, Users, Check } from "lucide-react";

export default function Slide12_PositioningICP() {
  const positioningItems = [
    "Instagram estrat\u00e9gico para autoridade (n\u00e3o s\u00f3 'postar bonito')",
    "Criativos que geram interesse genu\u00edno no paciente certo",
    "Diferencia\u00e7\u00e3o clara da concorr\u00eancia commodity",
    "Reconhecimento de marca na sua regi\u00e3o",
  ];

  const icpItems = [
    "Identifica\u00e7\u00e3o do perfil de paciente ideal",
    "An\u00e1lise comportamental e de prefer\u00eancias",
    "Segmenta\u00e7\u00e3o avan\u00e7ada para atingir esse p\u00fablico",
    "Comunica\u00e7\u00e3o persuasiva e personalizada",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="md" className="top-20 -left-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Positioning Column */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff2d92] to-[#e91e8c] flex items-center justify-center">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                POSICIONAMENTO DIGITAL
              </h2>
            </div>

            <div className="mb-6">
              <h3 className="text-[#ff2d92] font-semibold mb-3">O que fazemos:</h3>
              <ul className="space-y-3">
                {positioningItems.map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Check className="w-5 h-5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#ff2d92]/10 border border-[#ff2d92]/20">
              <p className="text-white/60 text-sm">
                <span className="text-[#ff2d92] font-semibold">Por que funciona:</span>{" "}
                Pacientes compram de quem confiam. Sem presen\u00e7a digital estrat\u00e9gica, voc\u00ea \u00e9 s\u00f3 mais uma op\u00e7\u00e3o.
              </p>
            </div>
          </motion.div>

          {/* ICP Column */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#9333ea] to-[#7c3aed] flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">MATRIZ DE ICP</h2>
            </div>

            <div className="mb-6">
              <h3 className="text-[#9333ea] font-semibold mb-3">O que fazemos:</h3>
              <ul className="space-y-3">
                {icpItems.map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Check className="w-5 h-5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#9333ea]/10 border border-[#9333ea]/20">
              <p className="text-white/60 text-sm">
                <span className="text-[#9333ea] font-semibold">Por que funciona:</span>{" "}
                Falar com todo mundo \u00e9 falar com ningu\u00e9m. ICP bem definido = custo menor + convers\u00e3o maior.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
