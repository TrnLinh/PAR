"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01_V2_DiagonalSplit() {
  return (
    <SlideContainer className="relative p-0!">
      {/* Top-left zone: Flood Fill */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[#1040C0]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
      </div>

      {/* Bottom-right zone: Dijkstra yellow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[#F0C020]"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
        />
      </div>

      {/* Diagonal border stripe */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute top-[-5%] left-[-5%] w-[110%] h-[110%]"
          style={{
            background: "linear-gradient(135deg, transparent 49%, #121212 49%, #121212 51%, transparent 51%)",
          }}
        />
      </div>

      {/* Flood Fill label — top-left */}
      <div className="absolute top-10 left-12 z-10">
        <AnimatedReveal delay={0.2} direction="left">
          <h1 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white">
            Flood
            <br />
            Fill
          </h1>
        </AnimatedReveal>
        <AnimatedReveal delay={0.5} direction="left">
          <p className="text-base text-white/60 font-bold uppercase tracking-wider mt-3">
            Exploration
          </p>
        </AnimatedReveal>
      </div>

      {/* Dijkstra label — bottom-right */}
      <div className="absolute bottom-10 right-12 z-10 text-right">
        <AnimatedReveal delay={0.35} direction="right">
          <h1 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-[#121212]">
            Dijkstra
          </h1>
        </AnimatedReveal>
        <AnimatedReveal delay={0.6} direction="right">
          <p className="text-base text-[#121212]/50 font-bold uppercase tracking-wider mt-3">
            Shortest Path
          </p>
        </AnimatedReveal>
      </div>

      {/* Central VS badge */}
      <div className="relative z-20 flex flex-col items-center">
        <AnimatedReveal delay={0.5}>
          <div className="w-28 h-28 bg-[#D02020] border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] flex items-center justify-center rotate-12">
            <span className="text-5xl font-black text-white uppercase -rotate-12">
              VS
            </span>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.8}>
          <p className="text-sm text-[#121212]/40 font-bold uppercase tracking-[0.25em] mt-6 bg-[#F0F0F0]/80 px-4 py-2 border-2 border-[#121212]">
            in Micromouse
          </p>
        </AnimatedReveal>
      </div>

      {/* Bottom center subtitle */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <AnimatedReveal delay={1.0}>
          <p className="text-sm text-[#121212]/30 font-medium text-center">
            How autonomous maze-solving robots explore, learn, and sprint
          </p>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
