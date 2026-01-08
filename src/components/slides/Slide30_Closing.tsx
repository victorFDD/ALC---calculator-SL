"use client";

import { motion } from "framer-motion";
import NovraLogo from "@/components/ui/NovraLogo";
import GlowOrb from "@/components/effects/GlowOrb";
import SparkleEffect from "@/components/effects/SparkleEffect";
import { Mail, Phone, Globe, MapPin } from "lucide-react";

export default function Slide30_Closing() {
  const contacts = [
    { icon: Mail, text: "contato@novrasolutions.com.br" },
    { icon: Phone, text: "WhatsApp: (98) 99999-9999" },
    { icon: Globe, text: "www.novrasolutions.com.br" },
    { icon: MapPin, text: "S\u00e3o Lu\u00eds - MA | Atendimento Nacional" },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <GlowOrb color="purple" size="md" className="top-20 -right-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -left-20" />
      <SparkleEffect count={20} />

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <NovraLogo size="lg" animated className="mx-auto mb-8" />

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            NOVRA <span className="text-gradient">SOLUTIONS</span>
          </h1>

          <motion.p
            className="text-lg text-white/60 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Transformando vis\u00f5es em realidade digital
          </motion.p>
        </motion.div>

        <motion.div
          className="p-6 rounded-2xl glass mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contacts.map((contact, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center">
                  <contact.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-white/80 text-sm text-left">{contact.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="h-px flex-grow bg-gradient-to-r from-transparent via-[#ff2d92]/50 to-transparent" />
          <motion.p
            className="text-white/40 text-sm"
            animate={{
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Obrigado pela aten\u00e7\u00e3o
          </motion.p>
          <div className="h-px flex-grow bg-gradient-to-r from-transparent via-[#ff2d92]/50 to-transparent" />
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 left-8 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        /novrasolutions
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        2026
      </motion.div>
    </div>
  );
}
