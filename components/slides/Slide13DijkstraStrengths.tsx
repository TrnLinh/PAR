"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";

const strengths = [
  {
    title: "Shortest path guarantee",
    desc: "Returns the lowest-total-cost route when the graph and edge weights are known",
  },
  {
    title: "Highly reliable",
    desc: "Its predictability is why Dijkstra remains a foundational planning algorithm",
  },
  {
    title: "Clear maze model",
    desc: "Fits Micromouse naturally by treating cells as nodes and passages as edges",
  },
  {
    title: "Better than unguided motion",
    desc: "Studies still found it faster and more efficient than simpler non-algorithmic navigation",
  },
];

const DECORATORS = [
  "rounded-full bg-[#F0C020]",
  "bg-[#1040C0]",
  "rounded-full bg-[#D02020]",
  "bg-[#F0C020]",
];

export default function Slide13DijkstraStrengths() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-10 max-w-6xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            {"Dijkstra's "}
            <span className='text-[#1040C0]'>Strengths</span>
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'
          staggerDelay={0.15}
          baseDelay={0.3}
        >
          {strengths.map((s, i) => (
            <StaggerItem key={i}>
              <div className='relative flex flex-col gap-2 p-6 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] h-full hover:-translate-y-1 transition-all duration-200'>
                <div
                  className={`absolute top-2 right-2 w-2 h-2 ${DECORATORS[i]}`}
                />
                <h3 className='text-xl font-bold uppercase text-[#1040C0]'>
                  {s.title}
                </h3>
                <p className='text-lg text-[#121212]/50 font-medium'>
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
