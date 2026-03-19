"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";

const steps = [
  {
    num: "1",
    label: "Initialize",
    text: "Set centre to 0, divide the 16 × 16 array into 4 symmetrical regions and assign increasing distance values outward",
  },
  {
    num: "2",
    label: "Sense",
    text: "Use sensors (ultrasonic / infrared) to detect walls around the current cell",
  },
  {
    num: "3",
    label: "Update",
    text: "When a new wall is discovered, update the maze data and rerun the flood-fill to recalculate distance values",
  },
  {
    num: "4",
    label: "Move",
    text: "Move to the adjacent cell with the lowest distance value",
  },
  {
    num: "5",
    label: "Repeat",
    text: "Repeat sense → update → move until the robot reaches the centre",
  },
  {
    num: "6",
    label: "Fast run",
    text: "Follow the pre-calculated shortest path at maximum speed without stopping to sense",
  },
];

const STEP_COLORS = [
  "#1040C0",
  "#D02020",
  "#F0C020",
  "#1040C0",
  "#D02020",
  "#F0C020",
];

export default function Slide06FloodFillHow() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-8 max-w-6xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            Flood Fill: <span className='text-[#1040C0]'>How It Works</span>
          </h2>
        </AnimatedReveal>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-4'>
          <StaggerContainer
            className='flex flex-col gap-3'
            staggerDelay={0.2}
            baseDelay={0.3}
          >
            {steps.map((s, i) => (
              <StaggerItem key={s.num} direction='left'>
                <div className='flex items-start gap-4 p-4 bg-white border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]'>
                  <div
                    className='shrink-0 w-10 h-10 flex items-center justify-center text-lg font-black text-white border-2 border-[#121212]'
                    style={{ backgroundColor: STEP_COLORS[i] }}
                  >
                    {s.num}
                  </div>
                  <div>
                    <p className='text-lg font-bold uppercase text-[#1040C0]'>
                      {s.label}
                    </p>
                    <p className='text-sm text-[#121212]/50 mt-0.5 font-medium'>
                      {s.text}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedReveal delay={0.5} direction='right'>
            <div className='code-block text-base md:text-lg leading-relaxed'>
              <p className='text-[#121212]/30 mb-3 text-sm font-bold uppercase tracking-wider'>
                // Pseudocode
              </p>
              <pre className='text-[#121212]/80'>{`function floodFill(maze, goals):
  values = all cells set to ∞
  for each goal:
    values[goal] = 0
    queue.push(goal)

  while queue not empty:
    cell = queue.pop()
    for each open neighbor:
      if values[neighbor] > values[cell]+1:
        values[neighbor] = values[cell]+1
        queue.push(neighbor)

function move(mouse):
  look at open neighbors
  move to the one with lowest value
  discover new walls
  re-run floodFill()`}</pre>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SlideContainer>
  );
}
