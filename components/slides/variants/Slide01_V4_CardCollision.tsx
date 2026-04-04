"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01_V4_CardCollision() {
  return (
    <SlideContainer className="relative">
      {/* Scattered geometric debris */}
      <div className="absolute top-[15%] left-[8%] w-6 h-6 bg-[#D02020] opacity-20 rotate-20" />
      <div className="absolute top-[25%] right-[12%] w-4 h-4 rounded-full bg-[#1040C0] opacity-15" />
      <div className="absolute bottom-[20%] left-[15%] w-5 h-5 rounded-full bg-[#F0C020] opacity-20" />
      <div className="absolute bottom-[30%] right-[8%] w-8 h-2 bg-[#D02020] opacity-15 rotate-[-15deg]" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Two colliding cards */}
        <div className="relative w-[750px] h-[320px]">
          {/* Flood Fill card — tilted left, coming from left */}
          <AnimatedReveal delay={0.2} direction="left">
            <div className="absolute top-0 left-0 w-[400px] bg-white border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 -rotate-4 z-10 hover:-rotate-2 transition-transform duration-300">
              <div className="w-full h-2 bg-[#1040C0] mb-6" />
              <h2 className="text-6xl font-black uppercase tracking-tighter text-[#1040C0] leading-none">
                Flood
                <br />
                Fill
              </h2>
              <p className="text-sm text-[#121212]/40 font-bold uppercase tracking-wider mt-4">
                Exploration Phase
              </p>
            </div>
          </AnimatedReveal>

          {/* Dijkstra card — tilted right, coming from right */}
          <AnimatedReveal delay={0.35} direction="right">
            <div className="absolute top-8 right-0 w-[400px] bg-white border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 rotate-3 z-20 hover:rotate-1 transition-transform duration-300">
              <div className="w-full h-2 bg-[#F0C020] mb-6" />
              <h2 className="text-6xl font-black uppercase tracking-tighter text-[#F0C020] leading-none drop-shadow-[2px_2px_0px_#121212]">
                Dijkstra
              </h2>
              <p className="text-sm text-[#121212]/40 font-bold uppercase tracking-wider mt-4">
                Shortest Path
              </p>
            </div>
          </AnimatedReveal>

          {/* VS badge at collision point */}
          <AnimatedReveal delay={0.55}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="w-20 h-20 rounded-full bg-[#D02020] border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212] flex items-center justify-center">
                <span className="text-3xl font-black text-white">VS</span>
              </div>
            </div>
          </AnimatedReveal>
        </div>

        {/* Subtitle area */}
        <AnimatedReveal delay={0.75}>
          <p className="text-3xl font-bold uppercase tracking-wider text-[#121212]/50 mt-4">
            in Micromouse
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={0.9}>
          <p className="text-lg text-[#121212]/35 font-medium max-w-xl text-center leading-relaxed">
            How autonomous maze-solving robots explore, learn, and sprint
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={1.05}>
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
