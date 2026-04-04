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
            <a
              href="https://github.com/TrnLinh/PAR"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-[#121212]/70 hover:text-[#1040C0] transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              github.com/TrnLinh/PAR
            </a>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
