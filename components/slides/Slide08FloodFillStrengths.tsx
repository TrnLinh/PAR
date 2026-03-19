"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";

const strengths = [
  {
    title: "Finds the shortest path",
    desc: "Specifically designed to guarantee the shortest cell-distance path — the ultimate goal for a fast run",
  },
  {
    title: "Simple to implement",
    desc: "Straightforward logic that is easy to implement on a microcontroller with limited resources",
  },
  {
    title: "Dynamic wall updates",
    desc: "Dynamically updates the maze map as the robot senses new walls during exploration, recalculating distances on the fly",
  },
];

const DECORATORS = [
  "rounded-full bg-[#1040C0]",
  "bg-[#F0C020]",
  "rounded-full bg-[#D02020]",
];

export default function Slide08FloodFillStrengths() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-10 max-w-6xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            Flood Fill <span className='text-[#1040C0]'>Strengths</span>
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className='grid grid-cols-1 md:grid-cols-3 gap-4 w-full'
          staggerDelay={0.12}
          baseDelay={0.3}
        >
          {strengths.map((s, i) => (
            <StaggerItem key={i}>
              <div className='relative flex flex-col items-center gap-3 p-6 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] text-center h-full hover:-translate-y-1 transition-all duration-200'>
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
