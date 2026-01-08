"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { Check } from "lucide-react";

export default function Slide21_Deliverables() {
  const deliverables = [
    "Gest\u00e3o completa de An\u00fancios Meta e Google (Branding + Convers\u00e3o)",
    "Planejamento estrat\u00e9gico do Funil de Capta\u00e7\u00e3o",
    "Copywriting para an\u00fancios e criativos",
    "Edi\u00e7\u00e3o profissional de criativos em v\u00eddeo",
    "Edi\u00e7\u00e3o de criativos est\u00e1ticos (carrross\u00e9is e artes)",
    "Fluxo IA Est\u00e9tica\u00ae (Urbana) - Atendimento 24/7",
    "CRM configurado + Processo comercial otimizado",
    "Script de Atendimento - Da capta\u00e7\u00e3o ao agendamento",
    "Playbook de Grava\u00e7\u00e3o de Criativos Vencedores",
    "Dashboard em tempo real para acompanhamento",
    "Grupo WhatsApp de suporte direto",
    "At\u00e9 3 reuni\u00f5es mensais estrat\u00e9gicas",
    "Relat\u00f3rios de performance e investimento",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            TUDO QUE <span className="text-gradient">VOC\u00ca RECEBE</span>
          </h1>
        </motion.div>

        <motion.div
          className="p-6 rounded-2xl glass"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-white/80 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
