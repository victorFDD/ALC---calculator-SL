"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { MessageCircle } from "lucide-react";

export default function Slide09_StrategicPause() {
  const questions = [
    "Qual o principal desafio que te trouxe aqui hoje?",
    "Se pudesse resolver apenas UM problema nos pr\u00f3ximos 90 dias, qual seria?",
    "Hoje voc\u00ea j\u00e1 investe em tr\u00e1fego pago ou marketing digital? Como tem sido?",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="purple" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff2d92]/20 text-[#ff2d92] text-sm font-medium mb-8"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <MessageCircle className="w-4 h-4" />
            Momento de Descoberta
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            PAUSA <span className="text-gradient">ESTRAT\u00c9GICA</span>
          </h1>

          <p className="text-xl text-white/60 mb-12">
            Antes de mostrar como fazemos isso acontecer,
            <br />
            preciso entender melhor o momento da sua cl\u00ednica.
          </p>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {questions.map((question, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl glass text-left"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.2, duration: 0.5 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(255, 45, 146, 0.15)",
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <p className="text-white text-lg">{question}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-white/40 text-sm mt-10 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          Tempo estimado: 4-5 minutos de conversa
        </motion.p>
      </div>
    </div>
  );
}
