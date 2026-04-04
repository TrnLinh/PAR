"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01_V5_BlueprintGrid() {
  return (
    <SlideContainer className="relative p-0!">
      {/* Grid structure: 3 columns x 3 rows */}
      <div className="relative z-10 grid grid-cols-[1fr_auto_1fr] grid-rows-[auto_1fr_auto] w-full h-full border-4 border-[#121212]">
        {/* Row 1: Header bar spanning full width */}
        <AnimatedReveal
          delay={0.1}
          direction="none"
          className="col-span-3 flex items-center justify-between px-8 py-3 border-b-4 border-[#121212] bg-[#121212]"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">
            Algorithm Comparison
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#D02020]" />
              <div className="w-2 h-2 bg-[#1040C0]" />
              <div className="w-2 h-2 bg-[#F0C020] rotate-45" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/30">
              Micromouse
            </span>
          </div>
        </AnimatedReveal>

        {/* Row 2, Col 1: Flood Fill cell */}
        <AnimatedReveal
          delay={0.3}
          direction="left"
          className="flex flex-col justify-center px-10 py-8 border-r-4 border-[#121212] bg-[#1040C0]"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-3">
            01 — Explore
          </span>
          <h2 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white">
            Flood
            <br />
            Fill
          </h2>
          <p className="text-sm text-white/50 font-medium mt-4 max-w-[280px]">
            Systematically explores every reachable cell, building a complete map of the maze
          </p>
        </AnimatedReveal>

        {/* Row 2, Col 2: VS connector */}
        <AnimatedReveal
          delay={0.5}
          direction="none"
          className="flex flex-col items-center justify-center px-8 bg-[#D02020] border-r-4 border-[#121212]"
        >
          <div className="w-1 h-16 bg-white/30 mb-4" />
          <span className="text-5xl font-black text-white uppercase">VS</span>
          <div className="w-1 h-16 bg-white/30 mt-4" />
        </AnimatedReveal>

        {/* Row 2, Col 3: Dijkstra cell */}
        <AnimatedReveal
          delay={0.35}
          direction="right"
          className="flex flex-col justify-center items-end text-right px-10 py-8 bg-[#F0C020]"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/40 mb-3">
            02 — Optimize
          </span>
          <h2 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-[#121212]">
            Dijkstra
          </h2>
          <p className="text-sm text-[#121212]/50 font-medium mt-4 max-w-[280px]">
            Computes the mathematically shortest path through the discovered maze
          </p>
        </AnimatedReveal>

        {/* Row 3: Footer bar */}
        <AnimatedReveal
          delay={0.7}
          direction="none"
          className="col-span-3 flex items-center justify-between px-8 py-3 border-t-4 border-[#121212]"
        >
          <p className="text-sm text-[#121212]/40 font-medium">
            How autonomous maze-solving robots explore, learn, and sprint
          </p>
          <span className="text-xs text-[#121212]/30 font-bold uppercase tracking-widest">
            Navigate with arrow keys
          </span>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
