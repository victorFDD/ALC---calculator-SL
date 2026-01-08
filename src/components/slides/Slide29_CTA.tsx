"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Rocket, Clock, X } from "lucide-react";

export default function Slide29_CTA() {
  const options = [
    {
      icon: Rocket,
      title: "OP\u00c7\u00c3O 1: COME\u00c7AR AGORA",
      description: "Fechar hoje, kickoff em 48h, campanhas no ar em 15 dias",
      color: "from-[#22c55e] to-[#16a34a]",
      highlight: true,
    },
    {
      icon: Clock,
      title: "OP\u00c7\u00c3O 2: PENSAR COM CALMA",
      description: "Receber proposta por email, agendar segunda conversa para alinhar d\u00favidas",
      color: "from-[#f59e0b] to-[#d97706]",
      highlight: false,
    },
    {
      icon: X,
      title: "OP\u00c7\u00c3O 3: N\u00c3O \u00c9 O MOMENTO",
      description: "Sem problema! Prefiro honestidade do que cliente insatisfeito depois",
      color: "from-[#6b7280] to-[#4b5563]",
      highlight: false,
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <SparkleEffect count={15} />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            SUA CL\u00cdNICA EST\u00c1 A UMA DECIS\u00c3O DE
            <br />
            <span className="text-gradient">TRANSFORMAR CAPTA\u00c7\u00c3O EM CI\u00caNCIA</span>
          </h1>

          <motion.p
            className="text-lg text-white/60 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            A pergunta n\u00e3o \u00e9 &quot;se&quot; voc\u00ea precisa de um sistema assim.
            <br />
            A pergunta \u00e9:{" "}
            <span className="text-gradient font-semibold">
              quanto tempo voc\u00ea ainda quer passar tentando descobrir sozinho?
            </span>
          </motion.p>
        </motion.div>

        <div className="space-y-4 mb-10">
          {options.map((option, index) => (
            <motion.div
              key={index}
              className={`p-5 rounded-2xl flex items-center gap-4 ${
                option.highlight
                  ? "bg-gradient-to-r from-[#22c55e]/20 to-[#16a34a]/10 border-2 border-[#22c55e]/50"
                  : "glass"
              }`}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center flex-shrink-0`}
              >
                <option.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold">{option.title}</h3>
                <p className="text-white/60 text-sm">{option.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="p-6 rounded-2xl bg-gradient-to-r from-[#ff2d92]/20 to-[#9333ea]/20 border border-[#ff2d92]/30"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-2xl text-white font-semibold">
            Qual dessas op\u00e7\u00f5es faz mais sentido pra voc\u00ea agora?
          </p>
        </motion.div>
      </div>
    </div>
  );
}
