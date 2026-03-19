"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import { BsLightningChargeFill, BsSearch } from "react-icons/bs";

export default function Slide04TwoPhases() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center gap-10 max-w-6xl w-full">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-center">
            Two Phases of <span className="text-[#1040C0]">Micromouse</span>
          </h2>
        </AnimatedReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-4">
          <AnimatedReveal delay={0.3} direction="left">
            <div className="flex flex-col items-center gap-5 p-8 bg-[#1040C0] border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] h-full text-white">
              <div className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center">
                <BsSearch size={28} />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tight">Exploration</h3>
              <p className="text-xl text-white/80 text-center leading-relaxed font-medium">
                Discover the maze by moving through it
              </p>
              <div className="flex flex-col gap-2 text-lg text-white/60 text-center font-medium">
                <span>Map unknown walls</span>
                <span>Build internal representation</span>
                <span>Navigate toward goal</span>
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.5} direction="right">
            <div className="flex flex-col items-center gap-5 p-8 bg-[#F0C020] border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] h-full text-[#121212]">
              <div className="w-16 h-16 border-4 border-[#121212] flex items-center justify-center">
                <BsLightningChargeFill size={28} />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tight">Fast Run</h3>
              <p className="text-xl text-[#121212]/70 text-center leading-relaxed font-medium">
                Exploit the best route at maximum speed
              </p>
              <div className="flex flex-col gap-2 text-lg text-[#121212]/50 text-center font-medium">
                <span>Full map is known</span>
                <span>Compute optimal path</span>
                <span>Minimize total time</span>
              </div>
            </div>
          </AnimatedReveal>
        </div>

        <AnimatedReveal delay={0.8}>
          <div className="flex items-center gap-4 text-lg text-[#121212]/40 mt-2 font-bold uppercase tracking-widest">
            <div className="w-10 h-1 bg-[#121212]/20" />
            <span>Explore first, then sprint</span>
            <div className="w-10 h-1 bg-[#121212]/20" />
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
