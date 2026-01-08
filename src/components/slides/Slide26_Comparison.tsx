"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import { Check, X } from "lucide-react";

export default function Slide26_Comparison() {
  const features = [
    { name: "Dura\u00e7\u00e3o", grow: "3 meses", scale: "6 meses", enterprise: "6-12 meses" },
    { name: "Gest\u00e3o Tr\u00e1fego", grow: "at\u00e9 R$ 10k", scale: "at\u00e9 R$ 10k", enterprise: "Ilimitado" },
    { name: "Carrross\u00e9is/m\u00eas", grow: "1", scale: "2", enterprise: "Completo" },
    { name: "Artes/m\u00eas", grow: "2", scale: "4", enterprise: "Completo" },
    { name: "CRM", grow: false, scale: "B\u00e1sico", enterprise: "Avan\u00e7ado" },
    { name: "Script Comercial", grow: false, scale: true, enterprise: "Avan\u00e7ado" },
    { name: "IA Urbana 24/7", grow: false, scale: false, enterprise: true },
    { name: "Social Media", grow: false, scale: false, enterprise: "Completa" },
    { name: "Reuni\u00f5es/m\u00eas", grow: "2", scale: "3", enterprise: "4" },
    { name: "Playbooks", grow: false, scale: true, enterprise: "+ Mentoria" },
  ];

  const renderCell = (value: boolean | string) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-[#22c55e]" />
      ) : (
        <X className="w-5 h-5 text-red-500/50" />
      );
    }
    return <span className="text-white/80 text-xs">{value}</span>;
  };

  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            COMPARA\u00c7\u00c3O <span className="text-gradient">R\u00c1PIDA</span>
          </h1>
        </motion.div>

        <motion.div
          className="rounded-2xl glass overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 text-left text-white/60 text-sm">ENTREG\u00c1VEL</th>
                <th className="p-4 text-center">
                  <span className="text-[#22d3ee] font-bold">GROW</span>
                </th>
                <th className="p-4 text-center bg-[#ff2d92]/10">
                  <span className="text-[#ff2d92] font-bold">SCALE</span>
                  <span className="ml-2 text-xs bg-[#ff2d92] text-white px-2 py-0.5 rounded-full">TOP</span>
                </th>
                <th className="p-4 text-center">
                  <span className="text-[#9333ea] font-bold">ENTERPRISE</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <motion.tr
                  key={index}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <td className="p-3 text-white/70 text-sm">{feature.name}</td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center">{renderCell(feature.grow)}</div>
                  </td>
                  <td className="p-3 text-center bg-[#ff2d92]/5">
                    <div className="flex justify-center">{renderCell(feature.scale)}</div>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center">{renderCell(feature.enterprise)}</div>
                  </td>
                </motion.tr>
              ))}
              <tr className="bg-white/5">
                <td className="p-4 text-white font-bold">INVESTIMENTO</td>
                <td className="p-4 text-center text-[#22d3ee] font-bold text-lg">R$ 14k</td>
                <td className="p-4 text-center bg-[#ff2d92]/10 text-[#ff2d92] font-bold text-lg">R$ 22k</td>
                <td className="p-4 text-center text-[#9333ea] font-bold text-lg">R$ 30k</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
