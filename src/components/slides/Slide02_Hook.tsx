"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import TextReveal from "@/components/effects/TextReveal";
import { Diamond, Target, Rocket } from "lucide-react";

export default function Slide02_Hook() {
  const features = [
    {
      icon: Diamond,
      text: "Capta\u00e7\u00e3o previs\u00edvel de pacientes ideais",
    },
    {
      icon: Target,
      text: "Presen\u00e7a digital que posiciona como autoridade",
    },
    {
      icon: Rocket,
      text: "Crescimento sem saturar seu time",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[url('/clinic-bg.jpg')] bg-cover bg-center opacity-5" />
      <GlowOrb color="pink" size="lg" className="top-1/4 -left-32" />
      <GlowOrb color="purple" size="md" className="bottom-1/4 -right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Main question */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            <TextReveal delay={0.2}>
              E se sua cl\u00ednica pudesse ter uma fila de espera de pacientes qualificados todos os dias?
            </TextReveal>
          </h1>

          {/* Subcopy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto">
              N\u00e3o \u00e9 sorte. N\u00e3o \u00e9 magia.
              <br />
              <span className="text-gradient font-semibold">
                \u00c9 o resultado de um sistema estrat\u00e9gico
              </span>{" "}
              que poucas cl\u00ednicas de est\u00e9tica dominam.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="glass rounded-2xl p-6 flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 + index * 0.2 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(255, 45, 146, 0.2)",
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/80 text-left text-sm font-medium">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
