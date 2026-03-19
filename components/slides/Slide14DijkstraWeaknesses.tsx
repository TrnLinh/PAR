"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import { StaggerContainer, StaggerItem } from "@/components/presentation/AnimatedReveal";
import { BsExclamationCircle } from "react-icons/bs";

const weaknesses = [
  {
    text: "No heuristics",
    detail: "Dijkstra is a uniform search algorithm, so it does not prioritize promising directions",
  },
  {
    text: "Expands in all directions",
    detail: "That makes it computationally expensive in larger or more complex mazes",
  },
  {
    text: "Not ideal for competition time limits",
    detail: "Micromouse runs are short, so exploring a full 16 x 16 maze this way can be too slow",
  },
  {
    text: "Extra sensing and hardware burden",
    detail: "Estimating edge distances can require odometry or wheel-rotation counting, increasing complexity and error risk",
  },
];

export default function Slide14DijkstraWeaknesses() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center gap-10 max-w-5xl w-full">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-center">
            {"Dijkstra's "}<span className="text-[#D02020]">Weaknesses</span>
          </h2>
        </AnimatedReveal>

        <StaggerContainer className="flex flex-col gap-3 w-full" staggerDelay={0.15} baseDelay={0.3}>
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
