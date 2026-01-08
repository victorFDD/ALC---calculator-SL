"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Rocket, Check, Star } from "lucide-react";

export default function Slide24_PlanScale() {
  const features = [
    "Gest\u00e3o de Tr\u00e1fego at\u00e9 R$ 10k/m\u00eas (Meta + Google)",
    "2 Carrross\u00e9is por m\u00eas",
    "4 Artes est\u00e1ticas por m\u00eas",
    "CRM B\u00e1sico configurado",
    "Script Comercial Completo Est\u00e9tica",
    "Playbook de Criativos",
    "3 Reuni\u00f5es mensais estrat\u00e9gicas",
  ];

  const differentials = [
    "Mais criativos = mais testes = mais convers\u00e3o",
    "CRM + Script = processo comercial profissional",
    "6 meses = tempo para otimizar e escalar",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <SparkleEffect count={10} />

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-8">
        <motion.div
          className="p-8 rounded-3xl glass border-2 border-[#ff2d92]/50 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Most chosen badge */}
          <motion.div
            className="absolute -top-1 -right-1 px-4 py-2 bg-gradient-to-r from-[#ff2d92] to-[#9333ea] rounded-bl-2xl rounded-tr-3xl"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-white fill-white" />
              <span className="text-white text-xs font-bold">MAIS ESCOLHIDO</span>
            </div>
          </motion.div>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">PLANO SCALE</h2>
              <p className="text-[#ff2d92]">Acelera\u00e7\u00e3o e Previsibilidade</p>
            </div>
          </div>

          {/* Duration */}
          <div className="inline-block px-4 py-2 rounded-full bg-[#ff2d92]/20 text-[#ff2d92] text-sm font-medium mb-6">
            DURA\u00c7\u00c3O: 6 meses
          </div>

          {/* For who */}
          <div className="mb-6 p-4 rounded-xl bg-white/5">
            <h3 className="text-white font-semibold mb-2">PARA QUEM \u00c9:</h3>
            <p className="text-white/60 text-sm">
              Cl\u00ednicas que j\u00e1 t\u00eam fluxo de pacientes e querem{" "}
              <span className="text-[#ff2d92] font-semibold">escalar com previsibilidade</span>.
              Busca estrutura\u00e7\u00e3o completa do comercial.
            </p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-4">TUDO DO GROW +</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Differentials */}
          <div className="mb-6 p-4 rounded-xl bg-[#ff2d92]/10 border border-[#ff2d92]/20">
            <h4 className="text-[#ff2d92] font-semibold mb-2 text-sm">DIFERENCIAIS:</h4>
            <ul className="space-y-1">
              {differentials.map((diff, index) => (
                <li key={index} className="text-white/60 text-xs">• {diff}</li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <motion.div
            className="text-center p-6 rounded-2xl bg-gradient-to-r from-[#ff2d92]/20 to-[#9333ea]/20 border border-[#ff2d92]/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-white/60 text-sm mb-2">INVESTIMENTO</p>
            <p className="text-4xl font-bold text-white mb-2">R$ 22.000</p>
            <p className="text-white/50 text-sm">(6 meses)</p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-[#22c55e] font-semibold">
                ou R$ 20.000 no PIX \u00e0 vista
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
