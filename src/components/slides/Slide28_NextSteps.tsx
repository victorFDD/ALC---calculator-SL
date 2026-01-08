"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { FileText, Calendar, Camera, Rocket, Check } from "lucide-react";

export default function Slide28_NextSteps() {
  const steps = [
    {
      step: "PASSO 1",
      time: "HOJE",
      icon: FileText,
      items: ["Assinatura do contrato digital", "Pagamento da primeira parcela ou \u00e0 vista"],
      color: "from-[#ff2d92] to-[#e91e8c]",
    },
    {
      step: "PASSO 2",
      time: "AT\u00c9 48H",
      icon: Calendar,
      items: ["Agendamento da Reuni\u00e3o de Kick-off", "Envio do question\u00e1rio estrat\u00e9gico"],
      color: "from-[#9333ea] to-[#7c3aed]",
    },
    {
      step: "PASSO 3",
      time: "AT\u00c9 7 DIAS",
      icon: Camera,
      items: [
        "Primeira capta\u00e7\u00e3o de materiais (v\u00eddeos/fotos)",
        "Cria\u00e7\u00e3o dos primeiros criativos",
        "Estrutura\u00e7\u00e3o de campanhas",
      ],
      color: "from-[#22d3ee] to-[#0ea5e9]",
    },
    {
      step: "PASSO 4",
      time: "AT\u00c9 15 DIAS",
      icon: Rocket,
      items: ["LAN\u00c7AMENTO OFICIAL DAS CAMPANHAS", "Monitoramento e primeiros ajustes"],
      color: "from-[#22c55e] to-[#16a34a]",
    },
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
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            PR\u00d3XIMOS <span className="text-gradient">PASSOS</span>
          </h1>
          <p className="text-white/60">(se decidir agora)</p>
        </motion.div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-5 rounded-2xl glass"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}
              >
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-white font-bold">{step.step}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/60 text-xs">
                    {step.time}
                  </span>
                </div>
                <ul className="space-y-1">
                  {step.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-white/70 text-sm">
                      <Check className="w-4 h-4 text-[#22c55e]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 p-4 rounded-xl bg-gradient-to-r from-[#ff2d92]/10 to-[#9333ea]/10 border border-[#ff2d92]/20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <p className="text-white/80">
            Do &quot;sim&quot; ao ar:{" "}
            <span className="text-gradient font-bold">no m\u00e1ximo 15 dias</span>. Sem enrola\u00e7\u00e3o.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
