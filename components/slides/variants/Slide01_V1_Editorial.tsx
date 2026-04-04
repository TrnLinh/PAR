"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01_V1_Editorial() {
  return (
    <SlideContainer className="relative items-start! justify-end!">
      {/* Massive vertical accent bar on the right */}
      <div className="absolute top-0 right-0 w-[38%] h-full bg-[#1040C0]" />
      <div className="absolute top-0 right-[38%] w-[2px] h-full bg-[#121212]" />

      {/* Yellow diagonal slash across the blue panel */}
      <div
        className="absolute top-0 right-0 w-[38%] h-full overflow-hidden"
        aria-hidden
      >
        <div className="absolute -bottom-20 -left-20 w-[200%] h-40 bg-[#F0C020] rotate-[-25deg] origin-bottom-left opacity-30" />
      </div>

      {/* Red dot cluster */}
      <div className="absolute top-12 right-[40%] w-5 h-5 rounded-full bg-[#D02020]" />
      <div className="absolute top-20 right-[42%] w-3 h-3 rounded-full bg-[#D02020] opacity-50" />
      <div className="absolute top-14 right-[44%] w-2 h-2 rounded-full bg-[#D02020] opacity-30" />

      {/* Content: hard left, bottom-aligned */}
      <div className="relative z-10 flex flex-col gap-6 max-w-[55%] pb-8">
        <AnimatedReveal delay={0.1} direction="left">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-1 bg-[#D02020]" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#121212]/40">
              Micromouse Algorithms
            </span>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.25}>
          <h1 className="text-8xl lg:text-[7rem] font-black uppercase tracking-tighter leading-[0.85]">
            <span className="text-[#1040C0]">Flood</span>
            <br />
            <span className="text-[#1040C0]">Fill</span>
          </h1>
        </AnimatedReveal>

        <AnimatedReveal delay={0.45}>
          <div className="flex items-center gap-4 my-2">
            <div className="w-16 h-[4px] bg-[#F0C020]" />
            <span className="text-4xl font-black text-[#121212]/20 uppercase">
              vs.
            </span>
            <div className="w-16 h-[4px] bg-[#F0C020]" />
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.6}>
          <h1 className="text-8xl lg:text-[7rem] font-black uppercase tracking-tighter leading-[0.85]">
            <span className="text-[#F0C020] drop-shadow-[3px_3px_0px_#121212]">
              Dijkstra
            </span>
          </h1>
        </AnimatedReveal>

        <AnimatedReveal delay={0.85}>
          <p className="text-lg text-[#121212]/50 font-medium leading-relaxed max-w-md mt-4">
            How autonomous maze-solving robots explore, learn, and sprint
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={1.0}>
          <div className="flex items-center gap-3 mt-4">
            <div className="w-3 h-3 rounded-full bg-[#D02020]" />
            <div className="w-3 h-3 bg-[#1040C0]" />
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-10 border-b-[#F0C020]" />
            <span className="text-xs text-[#121212]/30 font-bold uppercase tracking-widest ml-2">
              Navigate with arrow keys
            </span>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
