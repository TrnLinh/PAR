"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01_V3_MonumentalStack() {
  return (
    <SlideContainer className="relative justify-center! items-stretch! p-0!">
      {/* Full-width stacked rows */}
      <div className="relative z-10 flex flex-col w-full h-full">
        {/* Top thin bar */}
        <AnimatedReveal delay={0.1} direction="none">
          <div className="flex items-center justify-between px-10 py-3 border-b-4 border-[#121212]">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#121212]/40">
              Micromouse Algorithms
            </span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#D02020]" />
              <div className="w-3 h-3 bg-[#1040C0]" />
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-10 border-b-[#F0C020]" />
            </div>
          </div>
        </AnimatedReveal>

        {/* FLOOD FILL mega row */}
        <AnimatedReveal delay={0.25} direction="left" className="flex-2">
          <div className="flex items-center h-full px-10 border-b-4 border-[#121212] bg-[#1040C0]">
            <h1 className="text-[6rem] lg:text-[8rem] xl:text-[10rem] font-black uppercase tracking-tighter leading-none text-white whitespace-nowrap">
              Flood Fill
            </h1>
          </div>
        </AnimatedReveal>

        {/* VS divider row */}
        <AnimatedReveal delay={0.45} direction="none" className="flex-[0.6]">
          <div className="flex items-center justify-center h-full px-10 border-b-4 border-[#121212] bg-[#D02020]">
            <div className="flex items-center gap-6">
              <div className="w-24 h-1 bg-white/40" />
              <span className="text-4xl font-black text-white uppercase">
                vs.
              </span>
              <div className="w-24 h-1 bg-white/40" />
            </div>
          </div>
        </AnimatedReveal>

        {/* DIJKSTRA mega row */}
        <AnimatedReveal delay={0.6} direction="right" className="flex-2">
          <div className="flex items-center justify-end h-full px-10 border-b-4 border-[#121212] bg-[#F0C020]">
            <h1 className="text-[6rem] lg:text-[8rem] xl:text-[10rem] font-black uppercase tracking-tighter leading-none text-[#121212]">
              Dijkstra
            </h1>
          </div>
        </AnimatedReveal>

        {/* Bottom info bar */}
        <AnimatedReveal delay={0.85} direction="none" className="flex-[0.5]">
          <div className="flex items-center justify-between px-10 h-full">
            <p className="text-base text-[#121212]/50 font-medium">
              How autonomous maze-solving robots explore, learn, and sprint
            </p>
            <span className="text-xs text-[#121212]/30 font-bold uppercase tracking-widest">
              Navigate with arrow keys
            </span>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
