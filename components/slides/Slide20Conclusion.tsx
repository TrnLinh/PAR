"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide20Conclusion() {
  return (
    <SlideContainer className="relative">
      {/* Geometric decorations */}
      <div className="absolute top-20 left-12 w-20 h-20 rounded-full bg-[#D02020] opacity-15" />
      <div className="absolute bottom-36 right-16 w-28 h-28 bg-[#1040C0] opacity-10 rotate-45" />

      <div className="relative z-10 flex flex-col items-center text-center gap-10 max-w-5xl">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Conclusion</h2>
        </AnimatedReveal>

        <div className="flex flex-col gap-4 mt-4">
          <AnimatedReveal delay={0.3}>
            <div className="p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]">
              <p className="text-xl md:text-2xl font-bold">
                <span className="text-[#1040C0]">Flood Fill</span>{" "}
                <span className="text-[#121212]/50">excels at discovering the maze</span>
              </p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.5}>
            <div className="p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]">
              <p className="text-xl md:text-2xl font-bold">
                <span className="text-[#F0C020]">{"Dijkstra's"}</span>{" "}
                <span className="text-[#121212]/50">excels at optimizing the run</span>
              </p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.7}>
            <div className="p-5 border-4 border-[#121212] bg-[#F0C020] shadow-[6px_6px_0px_0px_#121212]">
              <p className="text-2xl md:text-3xl font-black text-[#121212] uppercase tracking-tight">
                Best micromouse planners combine both
              </p>
            </div>
          </AnimatedReveal>
        </div>

        <AnimatedReveal delay={1.0}>
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="flex items-center gap-4 text-xl font-bold uppercase">
              <span className="text-[#1040C0]">Explore</span>
              <span className="text-[#121212]/20 font-black">&rarr;</span>
              <span className="text-[#F0C020]">Optimize</span>
              <span className="text-[#121212]/20 font-black">&rarr;</span>
              <span className="text-[#D02020]">Sprint</span>
            </div>
            <div className="mt-6 px-8 py-4 border-4 border-[#121212] bg-[#121212] shadow-[6px_6px_0px_0px_#D02020]">
              <p className="text-xl text-white font-black uppercase tracking-widest">
                Thank you! Questions?
              </p>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
