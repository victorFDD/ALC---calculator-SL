"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import Card from "@/components/ui/Card";
import AnimatedCounter from "@/components/effects/AnimatedCounter";
import { TrendingUp, DollarSign, Building2, Target } from "lucide-react";

export default function Slide04_Numbers() {
  const stats = [
    {
      icon: TrendingUp,
      value: 8500,
      prefix: "+",
      label: "Leads qualificados gerados para cl\u00ednicas de est\u00e9tica",
      color: "from-[#ff2d92] to-[#e91e8c]",
    },
    {
      icon: DollarSign,
      value: 4200000,
      prefix: "R$ ",
      suffix: "+",
      label: "Em faturamento direto gerado para nossos clientes",
      color: "from-[#22d3ee] to-[#0ea5e9]",
    },
    {
      icon: Building2,
      value: 35,
      prefix: "",
      suffix: "+",
      label: "Cl\u00ednicas atendidas e em crescimento ativo",
      color: "from-[#9333ea] to-[#7c3aed]",
    },
    {
      icon: Target,
      value: 890000,
      prefix: "R$ ",
      suffix: "+",
      label: "Investidos em campanhas otimizadas e validadas",
      color: "from-[#f59e0b] to-[#d97706]",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-0 left-1/2 -translate-x-1/2" />
      <GlowOrb color="purple" size="md" className="bottom-20 left-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            NOSSOS <span className="text-gradient">N\u00daMEROS</span> FALAM
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
            >
              <Card variant="glow" className="h-full">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                      <AnimatedCounter
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        duration={2}
                      />
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
