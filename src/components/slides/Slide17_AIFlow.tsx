"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Bot, MessageCircle, Check, Clock } from "lucide-react";

export default function Slide17_AIFlow() {
  const features = [
    "Responde d\u00favidas sobre procedimentos 24/7",
    "Qualifica leads automaticamente (or\u00e7amento, interesse, urg\u00eancia)",
    "Agenda pr\u00e9-avalia\u00e7\u00f5es quando lead est\u00e1 pronto",
    "Faz follow-up autom\u00e1tico de leads esquecidos",
    "Mant\u00e9m tom, empatia e profissionalismo da sua marca",
  ];

  const phases = [
    { phase: "Fase 1", time: "30 dias", desc: "Calibra\u00e7\u00e3o e coleta de dados reais" },
    { phase: "Fase 2", time: "60 dias", desc: "Otimiza\u00e7\u00e3o e autonomia completa" },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="purple" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <GlowOrb color="cyan" size="md" className="top-20 -right-20" />
      <SparkleEffect count={8} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9333ea]/20 text-[#9333ea] text-sm font-medium mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Bot className="w-4 h-4" />
            Intelig\u00eancia Artificial
          </motion.div>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            FLUXO IA EST\u00c9TICA\u00ae <span className="text-gradient">(URBANA)</span>
          </h1>
          <p className="text-lg text-white/60">
            Atendimento e Qualifica\u00e7\u00e3o Inteligente 24/7
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* What it is */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#9333ea] to-[#7c3aed] flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">O QUE ELA FAZ</h3>
            </div>

            <p className="text-white/60 text-sm mb-4">
              Assistente de IA treinada especificamente para est\u00e9tica que atende, qualifica e mant\u00e9m leads aquecidos no WhatsApp da sua cl\u00ednica.
            </p>

            <ul className="space-y-2">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-xs">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Result and Phases */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#22c55e]/20 to-[#16a34a]/10 border border-[#22c55e]/30">
              <h3 className="text-white font-bold mb-2">RESULTADO</h3>
              <p className="text-white/70 text-sm">
                Sua equipe humana foca apenas em{" "}
                <span className="text-[#22c55e] font-semibold">
                  fechar agendamentos de leads j\u00e1 qualificados
                </span>
                . Zero lead perdido por demora no atendimento.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#ff2d92]" />
                <h3 className="text-white font-bold">IMPLEMENTA\u00c7\u00c3O</h3>
              </div>

              <div className="space-y-3">
                {phases.map((phase, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.2 }}
                  >
                    <div className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#ff2d92] to-[#9333ea] text-white text-xs font-bold">
                      {phase.time}
                    </div>
                    <div>
                      <span className="text-white font-semibold text-sm">{phase.phase}:</span>
                      <span className="text-white/60 text-sm ml-2">{phase.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
