"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

const floodFillStrengths = [
  "Very fast and simple to implement on microcontrollers",
  "Well suited to unknown mazes because it supports repeated replanning",
  "Low memory usage and strong practical performance in exploration",
];

const floodFillWeaknesses = [
  "Basic version may recompute too much",
  "Usually optimizes cell distance, not true travel time",
  "Less natural for turn penalties or richer motion models",
];

const dijkstraStrengths = [
  "Guarantees the optimal path on a known graph",
  "Can support weighted costs, such as turn penalties",
  "Stronger for final-path optimization once the maze is known",
];

const dijkstraWeaknesses = [
  "More computational and implementation overhead",
  "Less convenient during live exploration in an unknown maze",
  "Usually must be rerun when the map changes",
];

function SectionList({
  title,
  color,
  items,
}: {
  title: string;
  color: string;
  items: string[];
}) {
  return (
    <div>
      <p className='text-xs uppercase tracking-[0.22em] font-black text-[#121212]/45'>
        {title}
      </p>
      <ul className='mt-3 space-y-3'>
        {items.map((item) => (
          <li
            key={item}
            className='flex items-start gap-3 text-[0.95rem] md:text-[0.98rem] font-semibold text-[#121212]/72 leading-relaxed'
          >
            <span
              className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212]'
              style={{ backgroundColor: color }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Slide21EvaluationAlgorithms() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-6xl w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              Evaluation of
              <span className='block'>
                <span className='text-[#1040C0]'>Flood Fill</span>
                <span className='text-[#121212]/30'> and </span>
                <span className='text-[#F0C020]'>Dijkstra</span>
              </span>
            </h2>
          </div>
        </AnimatedReveal>

        <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 w-full'>
          <AnimatedReveal delay={0.25}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#1040C0]/10 shadow-[6px_6px_0px_0px_#121212]'>
              <h3 className='text-3xl font-black uppercase tracking-tight text-[#121212]'>
                Flood Fill
              </h3>
              <div className='mt-4 space-y-5'>
                <SectionList
                  title='Strengths'
                  color='#1040C0'
                  items={floodFillStrengths}
                />
                <SectionList
                  title='Weaknesses'
                  color='#D02020'
                  items={floodFillWeaknesses}
                />
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.4}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#F0C020]/20 shadow-[6px_6px_0px_0px_#121212]'>
              <h3 className='text-3xl font-black uppercase tracking-tight text-[#121212]'>
                Dijkstra
              </h3>
              <div className='mt-4 space-y-5'>
                <SectionList
                  title='Strengths'
                  color='#F0C020'
                  items={dijkstraStrengths}
                />
                <SectionList
                  title='Weaknesses'
                  color='#D02020'
                  items={dijkstraWeaknesses}
                />
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SlideContainer>
  );
}
