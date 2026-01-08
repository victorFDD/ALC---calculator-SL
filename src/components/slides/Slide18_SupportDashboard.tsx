"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { Calendar, MessageSquare, BarChart3, Check } from "lucide-react";

export default function Slide18_SupportDashboard() {
  const sections = [
    {
      icon: Calendar,
      title: "REUNI\u00d5ES ESTRAT\u00c9GICAS",
      color: "from-[#ff2d92] to-[#e91e8c]",
      items: [
        "An\u00e1lise de resultados",
        "Ajustes de estrat\u00e9gia",
        "Planejamento de pr\u00f3ximos passos",
        "Alinhamento de expectativas",
      ],
      subtitle: "At\u00e9 3 reuni\u00f5es mensais com nossa equipe",
    },
    {
      icon: MessageSquare,
      title: "GRUPO WHATSAPP DEDICADO",
      color: "from-[#22c55e] to-[#16a34a]",
      items: [
        "Respostas \u00e1geis",
        "Suporte cont\u00ednuo",
        "Acompanhamento em tempo real",
        "Sem burocracia, sem fric\u00e7\u00e3o",
      ],
      subtitle: "Comunica\u00e7\u00e3o direta com o time NOVRA",
    },
    {
      icon: BarChart3,
      title: "DASHBOARD EM TEMPO REAL",
      color: "from-[#22d3ee] to-[#0ea5e9]",
      items: [
        "Investimento x Retorno",
        "N\u00famero de leads captados",
        "Custo por lead",
        "Taxa de convers\u00e3o",
        "Transpar\u00eancia total",
      ],
      subtitle: "Acompanhe suas campanhas sempre que quiser",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="md" className="top-20 -left-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="p-5 rounded-2xl glass h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              <div className="flex flex-col h-full">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center mb-4`}
                >
                  <section.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {section.title}
                </h3>

                <p className="text-white/50 text-xs mb-4">{section.subtitle}</p>

                <ul className="space-y-2 flex-grow">
                  {section.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 + itemIndex * 0.05 }}
                    >
                      <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                      <span className="text-white/60 text-xs">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-white/40 text-sm">
            <span className="text-[#22c55e]">Transpar\u00eancia total</span> - Muitos clientes j\u00e1 foram queimados por ag\u00eancias &quot;caixa preta&quot;
          </p>
        </motion.div>
      </div>
    </div>
  );
}
