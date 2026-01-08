"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { X } from "lucide-react";

export default function Slide06_MarketScenario() {
  const pains = [
    {
      title: "Concorr\u00eancia brutal e commoditizada",
      description: "Toda cl\u00ednica da sua regi\u00e3o est\u00e1 anunciando do mesmo jeito",
    },
    {
      title: "Capta\u00e7\u00e3o imprevis\u00edvel que assusta",
      description: "Um m\u00eas vem 50 leads, no outro... 8. Imposs\u00edvel planejar.",
    },
    {
      title: "Or\u00e7amento queimado em leads frios",
      description: "Investe fortunas em tr\u00e1fego e pega leads que 's\u00f3 querem saber o pre\u00e7o'",
    },
    {
      title: "Perda de exclusividade e margens menores",
      description: "Pacientes comparando 6 cl\u00ednicas antes de decidir",
    },
    {
      title: "Time comercial saturado e desmotivado",
      description: "Recepcionistas sobrecarregadas com leads desqualificados",
    },
    {
      title: "Muito esfor\u00e7o investido, pouco resultado claro",
      description: "Trabalha 12h/dia mas n\u00e3o consegue projetar crescimento",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-1/2 -translate-y-1/2 -left-40 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            O CEN\u00c1RIO <span className="text-red-500">REAL</span> DAS
            <br />
            CL\u00cdNICAS DE EST\u00c9TICA HOJE
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pains.map((pain, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-5 rounded-xl bg-red-950/20 border border-red-900/30"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              whileHover={{
                backgroundColor: "rgba(127, 29, 29, 0.3)",
                borderColor: "rgba(239, 68, 68, 0.5)",
              }}
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                <X className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{pain.title}</h3>
                <p className="text-white/50 text-sm">{pain.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-white/60 text-lg italic">
            Alguma dessas situa\u00e7\u00f5es te soa familiar?
          </p>
        </motion.div>
      </div>
    </div>
  );
}
