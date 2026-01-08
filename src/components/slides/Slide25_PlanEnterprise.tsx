"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Diamond, Check, Crown } from "lucide-react";

export default function Slide25_PlanEnterprise() {
  const features = [
    "Gest\u00e3o de Tr\u00e1fego ILIMITADA (plataformas \u00e0 escolha)",
    "Social Media COMPLETA (feed, stories, estrat\u00e9gia)",
    "Fluxo IA Est\u00e9tica\u00ae (Urbana) - Atendimento 24/7",
    "CRM Avan\u00e7ado + Automa\u00e7\u00f5es complexas",
    "Landing Page ou Site personalizado (opcional)",
    "3 meses de manuten\u00e7\u00e3o gr\u00e1tis ap\u00f3s projeto",
    "Mentoria de Criativos (forma\u00e7\u00e3o do time interno)",
    "Script Comercial Avan\u00e7ado + Treinamento",
    "At\u00e9 4 Reuni\u00f5es mensais estrat\u00e9gicas",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="purple" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <GlowOrb color="pink" size="md" className="top-20 -right-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -left-20" />
      <SparkleEffect count={15} />

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-8">
        <motion.div
          className="p-8 rounded-3xl relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(255, 45, 146, 0.1), rgba(34, 211, 238, 0.1))",
            border: "2px solid rgba(147, 51, 234, 0.5)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Premium badge */}
          <motion.div
            className="absolute -top-1 -right-1 px-4 py-2 bg-gradient-to-r from-[#9333ea] via-[#ff2d92] to-[#22d3ee] rounded-bl-2xl rounded-tr-3xl"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ backgroundSize: "200% 200%" }}
          >
            <div className="flex items-center gap-1">
              <Crown className="w-4 h-4 text-white fill-white" />
              <span className="text-white text-xs font-bold">PREMIUM</span>
            </div>
          </motion.div>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#9333ea] via-[#ff2d92] to-[#22d3ee] flex items-center justify-center"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(147, 51, 234, 0.5)",
                  "0 0 40px rgba(255, 45, 146, 0.5)",
                  "0 0 20px rgba(34, 211, 238, 0.5)",
                  "0 0 20px rgba(147, 51, 234, 0.5)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Diamond className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold text-white">PLANO ENTERPRISE</h2>
              <p className="text-gradient">Domina\u00e7\u00e3o de Mercado</p>
            </div>
          </div>

          {/* Duration */}
          <div className="inline-block px-4 py-2 rounded-full bg-[#9333ea]/20 text-[#9333ea] text-sm font-medium mb-6">
            DURA\u00c7\u00c3O: 6-12 meses (customiz\u00e1vel)
          </div>

          {/* For who */}
          <div className="mb-6 p-4 rounded-xl bg-white/5">
            <h3 className="text-white font-semibold mb-2">PARA QUEM \u00c9:</h3>
            <p className="text-white/60 text-sm">
              Cl\u00ednicas consolidadas que buscam{" "}
              <span className="text-gradient font-semibold">dominar o mercado local</span>{" "}
              e estabelecer autoridade premium incontest\u00e1vel.
            </p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-4">TUDO DO SCALE +</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.06 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Why Enterprise */}
          <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-[#9333ea]/10 to-[#ff2d92]/10 border border-[#9333ea]/20">
            <p className="text-white/80 text-sm text-center">
              Voc\u00ea n\u00e3o quer apenas &quot;resultados&quot;. Voc\u00ea quer{" "}
              <span className="text-gradient font-bold">dominar seu mercado</span>.
            </p>
          </div>

          {/* Price */}
          <motion.div
            className="text-center p-6 rounded-2xl bg-gradient-to-r from-[#9333ea]/20 via-[#ff2d92]/20 to-[#22d3ee]/20 border border-[#9333ea]/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-white/60 text-sm mb-2">INVESTIMENTO</p>
            <p className="text-4xl font-bold text-white mb-2">R$ 30.000</p>
            <p className="text-white/50 text-sm">(6-12 meses)</p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-[#22c55e] font-semibold">
                ou R$ 27.000 no PIX \u00e0 vista (10% OFF)
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
