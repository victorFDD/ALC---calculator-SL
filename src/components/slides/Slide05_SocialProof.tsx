"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import Card from "@/components/ui/Card";
import { Instagram, Users, Heart, MessageCircle } from "lucide-react";

export default function Slide05_SocialProof() {
  const clients = [
    {
      name: "Cl\u00ednica Renove",
      followers: "12.5K",
      engagement: "4.8%",
      increase: "+320%",
    },
    {
      name: "Est\u00e9tica Premium",
      followers: "28.3K",
      engagement: "5.2%",
      increase: "+450%",
    },
    {
      name: "Belle Face",
      followers: "15.8K",
      engagement: "4.5%",
      increase: "+280%",
    },
    {
      name: "Derma Center",
      followers: "22.1K",
      engagement: "5.8%",
      increase: "+380%",
    },
    {
      name: "Cl\u00ednica Viva",
      followers: "19.4K",
      engagement: "4.9%",
      increase: "+290%",
    },
    {
      name: "Aura Skin",
      followers: "31.2K",
      engagement: "5.5%",
      increase: "+520%",
    },
  ];

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-20 -left-20" />
      <GlowOrb color="cyan" size="md" className="bottom-20 -right-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cl\u00ednicas que <span className="text-gradient">confiam</span> na NOVRA
          </h1>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            >
              <Card variant="gradient" className="h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff2d92] to-[#9333ea] flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">
                      {client.name}
                    </h3>
                    <span className="text-[#22c55e] text-xs font-medium">
                      {client.increase} leads
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-white/60">
                    <Users className="w-4 h-4" />
                    <span>{client.followers}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Heart className="w-4 h-4 text-[#ff2d92]" />
                    <span>{client.engagement}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-white/40 text-sm mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Resultados reais de cl\u00ednicas que implementaram o{" "}
          <span className="text-[#ff2d92]">M\u00e9todo Fluxo Est\u00e9tico\u00ae</span>
        </motion.p>
      </div>
    </div>
  );
}
