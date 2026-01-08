"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { FileText, Video, Check } from "lucide-react";

export default function Slide19_ScriptsPlaybooks() {
  const scriptItems = [
    "Abordagem de primeiro contato que conquista",
    "Recupera\u00e7\u00e3o de leads frios",
    "Conversas que conduzem ao agendamento",
    "T\u00e9cnicas de objection handling espec\u00edficas para est\u00e9tica",
  ];

  const playbookItems = [
    "T\u00e9cnicas de capta\u00e7\u00e3o de aten\u00e7\u00e3o em 3 segundos",
    "Enquadramentos profissionais",
    "O que mostrar (e o que N\u00c3O mostrar)",
    "Como multiplicar taxas de convers\u00e3o",
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="purple" size="lg" className="-top-20 right-1/4" />
      <GlowOrb color="pink" size="md" className="bottom-20 left-1/4" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            ENTREG\u00c1VEIS <span className="text-gradient">ESTRAT\u00c9GICOS</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Script */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff2d92] to-[#e91e8c] flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">SCRIPT EST\u00c9TICA</h3>
                <p className="text-white/50 text-xs">Da capta\u00e7\u00e3o ao agendamento</p>
              </div>
            </div>

            <p className="text-white/60 text-sm mb-4">
              Playbook completo de pr\u00e9-atendimento e follow-up:
            </p>

            <ul className="space-y-2 mb-6">
              {scriptItems.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-xs">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="p-3 rounded-lg bg-[#ff2d92]/10 border border-[#ff2d92]/20">
              <p className="text-white/70 text-xs">
                <span className="text-[#ff2d92] font-semibold">Resultado:</span> Equipe mais confiante, convers\u00e3o maior, processos replic\u00e1veis.
              </p>
            </div>
          </motion.div>

          {/* Playbook */}
          <motion.div
            className="p-6 rounded-2xl glass"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">PLAYBOOK DE GRAVA\u00c7\u00c3O</h3>
                <p className="text-white/50 text-xs">Criativos vencedores</p>
              </div>
            </div>

            <p className="text-white/60 text-sm mb-4">
              Como gravar criativos est\u00e9ticos vencedores:
            </p>

            <ul className="space-y-2 mb-6">
              {playbookItems.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-xs">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="p-3 rounded-lg bg-[#22d3ee]/10 border border-[#22d3ee]/20">
              <p className="text-white/70 text-xs">
                <span className="text-[#22d3ee] font-semibold">Resultado:</span> Voc\u00ea cria criativos de alto impacto sem depender da ag\u00eancia.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.p
          className="text-center text-white/40 text-sm mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Esses playbooks s\u00e3o &quot;pescado&quot; n\u00e3o &quot;peixe&quot;. Eles ganham autonomia ao longo do projeto.
        </motion.p>
      </div>
    </div>
  );
}
