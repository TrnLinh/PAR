"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

const parTopics = [
  "autonomous navigation",
  "path planning",
  "sensing and mapping",
  "real-time robot decision-making",
];

const tradeoffPoints = [
  "Flood Fill = fast replanning for exploration",
  "Dijkstra = optimal path planning on a known map",
];

export default function Slide19WhyRelevantToPAR() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-6xl w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              Why This Topic Is
              <span className='block text-[#D02020]'>Relevant to PAR</span>
            </h2>
          </div>
        </AnimatedReveal>

        <div className='grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-4 w-full'>
          <AnimatedReveal delay={0.25}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#1040C0]/10 shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#1040C0]'>
                Core PAR Topics
              </p>
              <p className='mt-2 text-lg font-bold text-[#121212] leading-relaxed'>
                Directly relates to core PAR topics:
              </p>
              <ul className='mt-4 space-y-3'>
                {parTopics.map((topic) => (
                  <li
                    key={topic}
                    className='flex items-start gap-3 text-[0.97rem] md:text-[1rem] font-semibold text-[#121212]/72 leading-relaxed'
                  >
                    <span className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212] bg-[#1040C0]' />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.4}>
            <div className='h-full flex flex-col gap-4'>
              <div className='p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
                <p className='text-lg font-semibold leading-relaxed text-[#121212]/75'>
                  Micromouse starts with an unknown maze, so it demonstrates
                  planning under uncertainty.
                </p>
              </div>

              <div className='p-5 border-4 border-[#121212] bg-[#F0C020]/20 shadow-[6px_6px_0px_0px_#121212]'>
                <p className='text-xs uppercase tracking-[0.22em] font-black text-[#8A6500]'>
                  Robotics Trade-Off
                </p>
                <p className='mt-2 text-lg font-bold text-[#121212] leading-relaxed'>
                  Flood Fill and Dijkstra show an important robotics trade-off:
                </p>
                <ul className='mt-3 space-y-3'>
                  {tradeoffPoints.map((point) => (
                    <li
                      key={point}
                      className='flex items-start gap-3 text-[0.96rem] md:text-[1rem] font-semibold text-[#121212]/72 leading-relaxed'
                    >
                      <span className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212] bg-[#F0C020]' />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedReveal>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'>
          <AnimatedReveal delay={0.55}>
            <div className='h-full p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#D02020]'>
                Real Applications
              </p>
              <p className='mt-2 text-[1rem] md:text-[1.02rem] font-semibold text-[#121212]/72 leading-relaxed'>
                The same ideas apply to real mobile robots such as warehouse,
                service, and indoor delivery robots.
              </p>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.7}>
            <div className='h-full p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#D02020]'>
                Coursework Relevance
              </p>
              <p className='mt-2 text-[1rem] md:text-[1.02rem] font-semibold text-[#121212]/72 leading-relaxed'>
                It is also highly relevant for coursework because Micromouse is
                small, measurable, and feasible to implement and test.
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SlideContainer>
  );
}
