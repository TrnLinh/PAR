"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide01Title() {
  return (
    <SlideContainer className="relative">
      {/* Geometric decorations */}
      <div className="absolute top-16 left-16 w-24 h-24 rounded-full bg-[#D02020] opacity-20" />
      <div className="absolute bottom-32 right-20 w-32 h-32 bg-[#1040C0] opacity-15 rotate-45" />
      <div className="absolute top-24 right-32 w-0 h-0 border-l-40 border-l-transparent border-r-40 border-r-transparent border-b-70 border-b-[#F0C020] opacity-20" />

      <div className="relative z-10 flex flex-col items-center text-center gap-8">
        <AnimatedReveal delay={0.2}>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
            <span className="text-[#1040C0]">Flood Fill</span>
            <span className="text-[#121212]/30 mx-4">vs.</span>
            <span className="text-[#F0C020]">Dijkstra</span>
          </h1>
        </AnimatedReveal>
        <AnimatedReveal delay={0.5}>
          <p className="text-2xl md:text-3xl text-[#121212]/60 font-bold uppercase tracking-wider max-w-4xl">
            in Micromouse
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.8}>
          <p className="text-lg md:text-xl text-[#121212]/40 max-w-3xl leading-relaxed font-medium">
            How autonomous maze-solving robots explore, learn, and sprint
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={1.1}>
          <div className="flex items-center gap-4 mt-8">
            <div className="w-3 h-3 rounded-full bg-[#D02020]" />
            <div className="w-3 h-3 bg-[#1040C0]" />
            <div className="w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-b-10 border-b-[#F0C020]" />
            <span className="text-base text-[#121212]/30 font-bold uppercase tracking-widest ml-2">Navigate with arrow keys</span>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
