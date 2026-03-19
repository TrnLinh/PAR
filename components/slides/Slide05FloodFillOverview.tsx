"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide05FloodFillOverview() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center text-center gap-10 max-w-5xl">
        <AnimatedReveal>
          <p className="text-lg text-[#1040C0]/60 uppercase tracking-widest font-bold">
            Algorithm 1
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.15}>
          <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter text-[#1040C0]">
            Flood Fill
          </h2>
        </AnimatedReveal>
        <AnimatedReveal delay={0.4}>
          <p className="text-xl md:text-2xl text-[#121212]/60 font-medium max-w-4xl leading-relaxed">
            One of the most classic and widely used methods for maze-solving in Micromouse.
            It assigns{" "}
            <span className="text-[#121212] font-bold">distance values</span>{" "}
            to each cell — the goal is{" "}
            <span className="text-[#1040C0] font-bold">0</span>, and values increase outward.
            The robot always moves to the{" "}
            <span className="text-[#1040C0] font-bold">lowest-value neighbor</span>.
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={0.7}>
          <div className="mt-4 p-6 bg-white border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] flex flex-col items-center justify-center">
            <div className="grid grid-cols-5 gap-2 items-center justify-center">
              {[
                [4, 3, 2, 3, 4],
                [3, 2, 1, 2, 3],
                [2, 1, 0, 1, 2],
                [3, 2, 1, 2, 3],
                [4, 3, 2, 3, 4],
              ].map((row, r) =>
                row.map((val, c) => (
                  <div
                    key={`${r}-${c}`}
                    className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center font-mono text-xl font-bold border-2 border-[#121212]"
                    style={{
                      backgroundColor:
                        val === 0
                          ? "#F0C020"
                          : `rgba(16, 64, 192, ${0.05 + (4 - val) * 0.08})`,
                      color: val === 0 ? "#121212" : "#1040C0",
                    }}
                  >
                    {val}
                  </div>
                )),
              )}
            </div>
            <p className="text-sm text-[#121212]/40 mt-4 font-bold uppercase tracking-wider">
              16 × 16 array in memory — centre is 0, values spread outward
            </p>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
