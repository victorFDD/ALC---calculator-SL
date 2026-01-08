"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Check } from "lucide-react";

export default function Slide08_Aspiration() {
  const aspirations = [
    {
      title: "Capta\u00e7\u00e3o di\u00e1ria de pacientes prontos para agendar",
      description:
        "Leads qualificados chegando todos os dias, n\u00e3o s\u00f3 'quando d\u00e1 sorte'",
    },
    {
      title: "Posicionamento de autoridade na sua regi\u00e3o",
      description:
        "Ser a cl\u00ednica que todo mundo conhece, respeita e recomenda",
    },
    {
      title: "Processo comercial que n\u00e3o perde oportunidades",
      description: "Da capta\u00e7\u00e3o ao agendamento: nada se perde no caminho",
    },
    {
      title: "Previsibilidade no faturamento mensal",
      description: "Voc\u00ea projeta metas reais, executa com clareza e alcan\u00e7a",
    },
    {
      title: "Menos desperd\u00edcio de tempo e verba",
      description:
        "Foco no que funciona, sem gastar energia em testes aleat\u00f3rios",
    },
    {
      title: "Escalabilidade sem perder qualidade",
      description: "Crescer de forma estrat\u00e9gica, sem enlouquecer ou saturar",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="-top-20 left-1/4" />
      <GlowOrb color="cyan" size="md" className="bottom-20 right-1/4" />
      <GlowOrb color="purple" size="md" className="top-1/2 -right-20" />
      <SparkleEffect count={12} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Imagina ter <span className="text-gradient">acesso a:</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aspirations.map((item, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-5 rounded-xl glass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(255, 45, 146, 0.15)",
              }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#22c55e] to-[#16a34a] flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
