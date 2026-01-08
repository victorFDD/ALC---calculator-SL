"use client";

import { motion } from "framer-motion";
import GlowOrb from "@/components/effects/GlowOrb";
import Card from "@/components/ui/Card";
import NovraLogo from "@/components/ui/NovraLogo";
import SparkleEffect from "@/components/effects/SparkleEffect";

export default function Slide03_Presentation() {
  return (
    <div className="slide-container bg-gradient-dark noise relative">
      {/* Background effects */}
      <GlowOrb color="pink" size="lg" className="-top-32 left-1/4" />
      <GlowOrb color="purple" size="md" className="bottom-20 right-1/4" />
      <SparkleEffect count={10} />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <NovraLogo size="lg" animated className="mx-auto mb-8" />

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            NOVRA <span className="text-gradient">SOLUTIONS</span>
          </h1>
          <p className="text-xl text-white/60 mb-12">
            Aceleradora de Cl\u00ednicas de Est\u00e9tica
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Card variant="glow" className="text-left">
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              Somos especialistas em{" "}
              <span className="text-gradient font-semibold">
                performance digital e capta\u00e7\u00e3o estrat\u00e9gica
              </span>{" "}
              exclusivamente para o mercado de est\u00e9tica e bem-estar.
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Nos \u00faltimos 2 anos, desenvolvemos o{" "}
              <span className="font-bold text-[#ff2d92]">M\u00e9todo Fluxo Est\u00e9tico\u00ae</span>
              : nossa metodologia validada para transformar cl\u00ednicas em m\u00e1quinas
              de capta\u00e7\u00e3o previs\u00edvel.
            </p>

            <motion.div
              className="border-l-4 border-[#ff2d92] pl-6 py-2 bg-[#ff2d92]/5 rounded-r-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <p className="text-white/90 italic">
                N\u00e3o seguimos o playbook do mercado.
                <br />
                <span className="text-gradient font-semibold">
                  Criamos o novo padr\u00e3o para quem quer crescer de verdade.
                </span>
              </p>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
