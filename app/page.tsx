"use client";
import { usePresentation } from "@/lib/hooks/usePresentation";
import SlideNav from "@/components/presentation/SlideNav";
import { AnimatePresence, motion } from "framer-motion";

import Slide01Title from "@/components/slides/Slide01Title";
import Slide02WhatIsMicromouse from "@/components/slides/Slide02WhatIsMicromouse";
import Slide03WhyHard from "@/components/slides/Slide03WhyHard";
import Slide04TwoPhases from "@/components/slides/Slide04TwoPhases";
import Slide05FloodFillOverview from "@/components/slides/Slide05FloodFillOverview";
import Slide06FloodFillHow from "@/components/slides/Slide06FloodFillHow";
import Slide07FloodFillDemo from "@/components/slides/Slide07FloodFillDemo";
import Slide08FloodFillStrengths from "@/components/slides/Slide08FloodFillStrengths";
import Slide09FloodFillWeaknesses from "@/components/slides/Slide09FloodFillWeaknesses";
import Slide10DijkstraOverview from "@/components/slides/Slide10DijkstraOverview";
import Slide11DijkstraHow from "@/components/slides/Slide11DijkstraHow";
import Slide12DijkstraDemo from "@/components/slides/Slide12DijkstraDemo";
import Slide13DijkstraStrengths from "@/components/slides/Slide13DijkstraStrengths";
import Slide14DijkstraWeaknesses from "@/components/slides/Slide14DijkstraWeaknesses";
import Slide15Comparison from "@/components/slides/Slide15Comparison";
import Slide16Race from "@/components/slides/Slide16Race";
import Slide17KeyInsight from "@/components/slides/Slide17KeyInsight";
import Slide18WhyPARMatters from "@/components/slides/Slide18WhyPARMatters";
import Slide19WhyRelevantToPAR from "@/components/slides/Slide19WhyRelevantToPAR";
import Slide20EvaluationMicromouse from "@/components/slides/Slide20EvaluationMicromouse";
import Slide21EvaluationAlgorithms from "@/components/slides/Slide21EvaluationAlgorithms";
import Slide18Research from "@/components/slides/Slide18Research";
import Slide19Takeaways from "@/components/slides/Slide19Takeaways";
import SlideUseOfAI from "@/components/slides/SlideUseOfAI";
import Slide20Conclusion from "@/components/slides/Slide20Conclusion";

const slides = [
  Slide01Title,
  Slide02WhatIsMicromouse,
  Slide03WhyHard,
  Slide04TwoPhases,
  Slide05FloodFillOverview,
  Slide06FloodFillHow,
  Slide07FloodFillDemo,
  Slide08FloodFillStrengths,
  Slide09FloodFillWeaknesses,
  Slide10DijkstraOverview,
  Slide11DijkstraHow,
  Slide12DijkstraDemo,
  Slide13DijkstraStrengths,
  Slide14DijkstraWeaknesses,
  Slide15Comparison,
  Slide16Race,
  Slide17KeyInsight,
  Slide18WhyPARMatters,
  Slide19WhyRelevantToPAR,
  Slide20EvaluationMicromouse,
  Slide21EvaluationAlgorithms,
  Slide18Research,
  SlideUseOfAI,
  Slide20Conclusion,
];

export default function Home() {
  const { currentSlide, next, prev, goTo, toggleFullscreen, totalSlides } =
    usePresentation(slides.length);

  const SlideComponent = slides[currentSlide];

  return (
    <div className='relative w-screen h-screen overflow-hidden bg-[#F0F0F0]'>
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.995 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.005 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className='absolute inset-0'
        >
          <SlideComponent />
        </motion.div>
      </AnimatePresence>

      <SlideNav
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrev={prev}
        onNext={next}
        onGoTo={goTo}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}
