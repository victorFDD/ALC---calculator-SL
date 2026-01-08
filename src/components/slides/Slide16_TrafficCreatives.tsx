"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { BarChart3, Video, Check } from "lucide-react";

export default function Slide16_TrafficCreatives() {
  const managementItems = [
    "Planejamento estrat\u00e9gico do funil de capta\u00e7\u00e3o",
    "Campanhas de Branding (autoridade)",
    "Campanhas de Convers\u00e3o (agendamentos diretos)",
    "Otimiza\u00e7\u00e3o cont\u00ednua baseada em dados reais",
  ];

  const creativeItems = [
    "Escrevemos roteiros persuasivos para seus an\u00fancios",
    "Voc\u00ea apenas grava o procedimento",
    "Editamos de forma estrat\u00e9gica para maximizar convers\u00e3o",
    "Thumb + copy + descri\u00e7\u00e3o: tudo otimizado",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="-top-20 left-1/4" />
      <GlowOrb color="cyan" size="md" className="bottom-20 right-1/4" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            GEST\u00c3O DE AN\u00daCION & <span className="text-gradient">CRIA\u00c7\u00c3O DE CRIATIVOS</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Management */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff2d92] to-[#e91e8c] flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">GEST\u00c3O</h3>
            </div>
            <ul className="space-y-3">
              {managementItems.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Check className="w-5 h-5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Creatives */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">CRIATIVOS EM V\u00cdDEO</h3>
            </div>
            <ul className="space-y-3">
              {creativeItems.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <Check className="w-5 h-5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 p-4 rounded-xl bg-gradient-to-r from-[#ff2d92]/10 to-[#22d3ee]/10 border border-white/10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <p className="text-white/80 text-lg">
            <span className="text-gradient font-semibold">Seu trabalho:</span> gravar.{" "}
            <span className="text-gradient-cyan font-semibold">Nosso trabalho:</span> transformar em an\u00fancio vencedor.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
