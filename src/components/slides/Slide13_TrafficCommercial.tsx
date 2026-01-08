"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { BarChart3, RefreshCcw, Check } from "lucide-react";

export default function Slide13_TrafficCommercial() {
  const trafficItems = [
    "Funil de capta\u00e7\u00e3o com m\u00faltiplos est\u00e1gios",
    "Filtros avan\u00e7ados para atrair leads qualificados",
    "Campanhas simult\u00e2neas: convers\u00e3o + branding",
    "Qualifica\u00e7\u00e3o autom\u00e1tica antes do contato humano",
  ];

  const commercialItems = [
    "CRM estruturado para gest\u00e3o de leads",
    "Cad\u00eancia de follow-up otimizada",
    "Scripts de atendimento que convertem",
    "Treinamento do time comercial",
    "Melhora na taxa leads \u2192 agendamentos",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="cyan" size="md" className="top-20 -left-20" />
      <GlowOrb color="pink" size="md" className="bottom-20 -right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traffic Column */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] flex items-center justify-center">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                TR\u00c1FEGO PAGO ESTRAT\u00c9GICO
              </h2>
            </div>

            <div className="mb-6">
              <h3 className="text-[#22d3ee] font-semibold mb-3">O que fazemos:</h3>
              <ul className="space-y-3">
                {trafficItems.map((item, index) => (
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

            <div className="p-4 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/20">
              <p className="text-white/60 text-sm">
                <span className="text-[#22d3ee] font-semibold">Por que funciona:</span>{" "}
                Tr\u00e1fego sem estrat\u00e9gia queima dinheiro. Tr\u00e1fego estruturado \u00e9 previs\u00edvel e escal\u00e1vel.
              </p>
            </div>
          </motion.div>

          {/* Commercial Column */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f59e0b] to-[#d97706] flex items-center justify-center">
                <RefreshCcw className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                PROCESSO COMERCIAL EFICIENTE
              </h2>
            </div>

            <div className="mb-6">
              <h3 className="text-[#f59e0b] font-semibold mb-3">O que fazemos:</h3>
              <ul className="space-y-3">
                {commercialItems.map((item, index) => (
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

            <div className="p-4 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/20">
              <p className="text-white/60 text-sm">
                <span className="text-[#f59e0b] font-semibold">Por que funciona:</span>{" "}
                De nada adianta captar 100 leads se 80 se perdem porque o processo comercial \u00e9 falho.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
