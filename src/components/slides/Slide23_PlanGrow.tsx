"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { TrendingUp, Check } from "lucide-react";

export default function Slide23_PlanGrow() {
  const features = [
    "Gest\u00e3o de Tr\u00e1fego Pago (at\u00e9 R$ 10k/m\u00eas em Meta + Google)",
    "1 Carrossel por m\u00eas para feed",
    "2 Artes est\u00e1ticas por m\u00eas",
    "Confec\u00e7\u00e3o e edi\u00e7\u00e3o de criativos em v\u00eddeo",
    "Dashboard em tempo real",
    "Grupo WhatsApp de suporte",
    "2 Reuni\u00f5es mensais estrat\u00e9gicas",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="cyan" size="lg" className="top-1/2 left-1/4 -translate-y-1/2 opacity-30" />

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-8">
        <motion.div
          className="p-8 rounded-3xl glass border border-[#22d3ee]/30"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">PLANO GROW</h2>
              <p className="text-[#22d3ee]">Estrutura\u00e7\u00e3o e Valida\u00e7\u00e3o</p>
            </div>
          </div>

          {/* Duration */}
          <div className="inline-block px-4 py-2 rounded-full bg-[#22d3ee]/20 text-[#22d3ee] text-sm font-medium mb-6">
            DURA\u00c7\u00c3O: 3 meses
          </div>

          {/* For who */}
          <div className="mb-6 p-4 rounded-xl bg-white/5">
            <h3 className="text-white font-semibold mb-2">PARA QUEM \u00c9:</h3>
            <p className="text-white/60 text-sm">
              Cl\u00ednicas que est\u00e3o come\u00e7ando ou reestruturando presen\u00e7a digital.
              Quer testar o sistema com investimento controlado.
            </p>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h3 className="text-white font-semibold mb-4">O QUE EST\u00c1 INCLU\u00cdDO:</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <motion.div
            className="text-center p-6 rounded-2xl bg-gradient-to-r from-[#22d3ee]/20 to-[#0ea5e9]/20 border border-[#22d3ee]/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-white/60 text-sm mb-2">INVESTIMENTO</p>
            <p className="text-4xl font-bold text-white mb-2">R$ 14.000</p>
            <p className="text-white/50 text-sm">(3 meses)</p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-[#22c55e] font-semibold">
                ou R$ 12.000 no PIX \u00e0 vista
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
