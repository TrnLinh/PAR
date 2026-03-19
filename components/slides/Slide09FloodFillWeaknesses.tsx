"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";
import { BsExclamationCircle } from "react-icons/bs";

const weaknesses = [
  {
    text: "Slow full re-flood",
    detail: "The basic version performs a full maze flood every time a single wall is sensed — Modified Flood Fill is needed to mitigate this",
  },
  {
    text: "Scales poorly to larger mazes",
    detail: "Memory requirements and update times increase significantly in larger or non-standard mazes; graph-theory algorithms may be more appropriate",
  },
  {
    text: "Requires sufficient maze data",
    detail: "The robot needs the entire maze map (or enough of it) to compute an accurate shortest path to the goal",
  },
];

export default function Slide09FloodFillWeaknesses() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center gap-10 max-w-5xl w-full">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-center">
            Flood Fill <span className="text-[#D02020]">Weaknesses</span>
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className="flex flex-col gap-3 w-full"
          staggerDelay={0.15}
          baseDelay={0.3}
        >
          {weaknesses.map((w, i) => (
            <StaggerItem key={i} direction="left">
              <div className="flex items-start gap-4 p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212]">
                <div className="shrink-0 w-10 h-10 bg-[#D02020] border-2 border-[#121212] flex items-center justify-center">
                  <BsExclamationCircle className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold uppercase text-[#D02020]">{w.text}</p>
                  <p className="text-base text-[#121212]/50 mt-1 font-medium">{w.detail}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
