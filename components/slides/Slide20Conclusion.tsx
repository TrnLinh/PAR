"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide20Conclusion() {
  return (
    <SlideContainer className="relative">
      <div className="absolute top-20 left-12 w-20 h-20 rounded-full bg-[#D02020] opacity-15" />
      <div className="absolute bottom-36 right-16 w-28 h-28 bg-[#1040C0] opacity-10 rotate-45" />
      <div className="absolute top-12 right-24 w-16 h-16 rounded-full bg-[#F0C020] opacity-15" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center gap-8 max-w-5xl h-full">
        <AnimatedReveal>
          <h2 className="text-9xl font-black uppercase tracking-tighter text-[#121212]">
            Thank You!
          </h2>
        </AnimatedReveal>

        <AnimatedReveal delay={0.4}>
          <p className="text-2xl text-[#121212]/60 font-medium">
            If you have any questions, please ask ChatGPT
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={0.7}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-3xl font-black text-[#121212] tracking-tight">
              Tran Hoang Linh
            </p>
            <p className="text-xl font-bold text-[#1040C0] tracking-wide">
              s4043097
            </p>
            <div className="mt-2 px-8 py-3 border-4 border-[#121212] bg-[#F0C020] shadow-[6px_6px_0px_0px_#121212]">
              <p className="text-xl font-black text-[#121212] uppercase tracking-widest">
                COSC3011 — Programming Autonomous Robots
              </p>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
