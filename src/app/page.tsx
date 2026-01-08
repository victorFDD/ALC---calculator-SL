"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Effects
import ParticlesBackground from "@/components/effects/ParticlesBackground";

// UI Components
import SlideNavigation from "@/components/ui/SlideNavigation";
import ProgressBar from "@/components/ui/ProgressBar";

// Slides
import Slide01_Opening from "@/components/slides/Slide01_Opening";
import Slide02_Hook from "@/components/slides/Slide02_Hook";
import Slide03_Presentation from "@/components/slides/Slide03_Presentation";
import Slide04_Numbers from "@/components/slides/Slide04_Numbers";
import Slide05_SocialProof from "@/components/slides/Slide05_SocialProof";
import Slide06_MarketScenario from "@/components/slides/Slide06_MarketScenario";
import Slide07_Risk from "@/components/slides/Slide07_Risk";
import Slide08_Aspiration from "@/components/slides/Slide08_Aspiration";
import Slide09_StrategicPause from "@/components/slides/Slide09_StrategicPause";
import Slide10_Solution from "@/components/slides/Slide10_Solution";
import Slide11_FourPillars from "@/components/slides/Slide11_FourPillars";
import Slide12_PositioningICP from "@/components/slides/Slide12_PositioningICP";
import Slide13_TrafficCommercial from "@/components/slides/Slide13_TrafficCommercial";
import Slide14_Differentials from "@/components/slides/Slide14_Differentials";
import Slide15_Transition from "@/components/slides/Slide15_Transition";
import Slide16_TrafficCreatives from "@/components/slides/Slide16_TrafficCreatives";
import Slide17_AIFlow from "@/components/slides/Slide17_AIFlow";
import Slide18_SupportDashboard from "@/components/slides/Slide18_SupportDashboard";
import Slide19_ScriptsPlaybooks from "@/components/slides/Slide19_ScriptsPlaybooks";
import Slide20_Guarantee from "@/components/slides/Slide20_Guarantee";
import Slide21_Deliverables from "@/components/slides/Slide21_Deliverables";
import Slide22_PlansIntro from "@/components/slides/Slide22_PlansIntro";
import Slide23_PlanGrow from "@/components/slides/Slide23_PlanGrow";
import Slide24_PlanScale from "@/components/slides/Slide24_PlanScale";
import Slide25_PlanEnterprise from "@/components/slides/Slide25_PlanEnterprise";
import Slide26_Comparison from "@/components/slides/Slide26_Comparison";
import Slide27_Timeline from "@/components/slides/Slide27_Timeline";
import Slide28_NextSteps from "@/components/slides/Slide28_NextSteps";
import Slide29_CTA from "@/components/slides/Slide29_CTA";
import Slide30_Closing from "@/components/slides/Slide30_Closing";

const slides = [
  { component: Slide01_Opening, title: "Abertura" },
  { component: Slide02_Hook, title: "Hook Emocional" },
  { component: Slide03_Presentation, title: "Apresentacao NOVRA" },
  { component: Slide04_Numbers, title: "Numeros de Autoridade" },
  { component: Slide05_SocialProof, title: "Prova Social" },
  { component: Slide06_MarketScenario, title: "Cenario do Mercado" },
  { component: Slide07_Risk, title: "Risco de Fazer Sozinho" },
  { component: Slide08_Aspiration, title: "O Que Voce Busca" },
  { component: Slide09_StrategicPause, title: "Pausa Estrategica" },
  { component: Slide10_Solution, title: "Metodo Fluxo Estetico" },
  { component: Slide11_FourPillars, title: "4 Pilares" },
  { component: Slide12_PositioningICP, title: "Posicionamento + ICP" },
  { component: Slide13_TrafficCommercial, title: "Trafego + Comercial" },
  { component: Slide14_Differentials, title: "Diferenciais" },
  { component: Slide15_Transition, title: "Transicao" },
  { component: Slide16_TrafficCreatives, title: "Gestao + Criativos" },
  { component: Slide17_AIFlow, title: "Fluxo IA Estetica" },
  { component: Slide18_SupportDashboard, title: "Suporte + Dashboard" },
  { component: Slide19_ScriptsPlaybooks, title: "Scripts + Playbooks" },
  { component: Slide20_Guarantee, title: "Garantia 90 Dias" },
  { component: Slide21_Deliverables, title: "Entregaveis" },
  { component: Slide22_PlansIntro, title: "3 Formas de Comecar" },
  { component: Slide23_PlanGrow, title: "Plano Grow" },
  { component: Slide24_PlanScale, title: "Plano Scale" },
  { component: Slide25_PlanEnterprise, title: "Plano Enterprise" },
  { component: Slide26_Comparison, title: "Comparacao" },
  { component: Slide27_Timeline, title: "Timeline" },
  { component: Slide28_NextSteps, title: "Proximos Passos" },
  { component: Slide29_CTA, title: "Call to Action" },
  { component: Slide30_Closing, title: "Fechamento" },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const goToPrevious = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious, goToSlide]);

  // Touch/swipe navigation
  useEffect(() => {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToNext();
        } else {
          goToPrevious();
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goToNext, goToPrevious]);

  const CurrentSlideComponent = slides[currentSlide].component;
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0d0d0d]">
      {/* Background particles */}
      <ParticlesBackground />

      {/* Progress bar */}
      <ProgressBar progress={progress} />

      {/* Current slide title */}
      <motion.div
        className="fixed top-4 left-4 z-50 glass px-4 py-2 rounded-full"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="text-white/50 text-xs">
          {slides[currentSlide].title}
        </span>
      </motion.div>

      {/* Slide content with transitions */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onGoToSlide={goToSlide}
      />

      {/* Keyboard shortcuts hint */}
      <motion.div
        className="fixed top-4 right-4 z-50 glass px-4 py-2 rounded-full"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="text-white/30 text-xs">
          ← → ou swipe para navegar
        </span>
      </motion.div>
    </main>
  );
}
