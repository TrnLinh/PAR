"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";

const tips = [
  {
    title: "Store walls efficiently",
    code: "walls[row][col] = 4-bit bitmask  // N=1, E=2, S=4, W=8",
  },
  {
    title: "Maintain a distance field",
    code: "floodValues[16][16]  // re-flood after each wall update",
  },
  {
    title: "Build a weighted state graph",
    code: "Node = (row, col, heading)  // 4 nodes per cell",
  },
  {
    title: "Tie-breaking matters",
    code: "prefer direction that matches current heading",
  },
  {
    title: "Turn cost matters for fast runs",
    code: "turnPenalty = 0.3\u20131.0 \u00d7 moveCost  // tune per robot",
  },
];

const NUM_COLORS = ["#1040C0", "#D02020", "#F0C020", "#1040C0", "#D02020"];

export default function Slide19Takeaways() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-8 max-w-5xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            Implementation <span className='text-[#1040C0]'>Takeaways</span>
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className='flex flex-col gap-3 w-full'
          staggerDelay={0.12}
          baseDelay={0.3}
        >
          {tips.map((tip, i) => (
            <StaggerItem key={i} direction='left'>
              <div className='flex items-start gap-4 p-4 bg-white border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]'>
                <div
                  className='shrink-0 w-8 h-8 flex items-center justify-center text-sm font-black text-white border-2 border-[#121212]'
                  style={{ backgroundColor: NUM_COLORS[i] }}
                >
                  {i + 1}
                </div>
                <div className='flex flex-col gap-1.5'>
                  <p className='text-lg font-bold uppercase'>{tip.title}</p>
                  <code className='text-sm font-mono px-2.5 py-1 bg-[#F0F0F0] border-2 border-[#121212] text-[#121212]/60'>
                    {tip.code}
                  </code>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
