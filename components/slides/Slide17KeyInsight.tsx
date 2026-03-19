"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

const autonomyPipeline = [
  "sensing walls",
  "building a map",
  "planning a path",
  "replanning with new information",
  "executing motion accurately",
];

const coreChallenges = [
  "uncertainty",
  "limited computation",
  "real-time decision-making",
  "motion accuracy",
];

export default function Slide17KeyInsight() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-6xl w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              Why Micromouse Is Important
              <span className='block text-[#1040C0]'>
                to Autonomous Robotics
              </span>
            </h2>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.2} className='w-full'>
          <div className='w-full p-4 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
            <p className='text-lg md:text-xl font-semibold leading-relaxed text-[#121212]/75'>
              Micromouse is a compact benchmark for autonomous mobile robotics.
            </p>
          </div>
        </AnimatedReveal>

        <div className='grid grid-cols-1 xl:grid-cols-[1.08fr_0.92fr] gap-4 w-full'>
          <AnimatedReveal delay={0.35} className='h-full'>
            <div className='h-full flex flex-col gap-4'>
              <div className='p-5 border-4 border-[#121212] bg-[#1040C0]/10 shadow-[6px_6px_0px_0px_#121212]'>
                <p className='text-xs uppercase tracking-[0.22em] font-black text-[#1040C0]'>
                  Full Autonomy Pipeline
                </p>
                <p className='mt-2 text-lg font-bold text-[#121212]'>
                  It combines the full autonomy pipeline in one system:
                </p>
                <ul className='mt-3 space-y-2'>
                  {autonomyPipeline.map((item) => (
                    <li
                      key={item}
                      className='flex items-start gap-3 text-[0.96rem] md:text-[1rem] font-medium text-[#121212]/70 leading-relaxed'
                    >
                      <span className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212] bg-[#1040C0]' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
                <p className='text-lg font-semibold leading-relaxed text-[#121212]/75'>
                  It is important because it turns robot navigation into a
                  measurable, repeatable research problem.
                </p>
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.5} className='h-full'>
            <div className='h-full p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#D02020]'>
                Real Robotics Relevance
              </p>
              <p className='mt-2 text-lg font-bold text-[#121212] leading-relaxed'>
                Although the maze is simplified, the core challenges are the
                same as real mobile robots:
              </p>
              <ul className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3'>
                {coreChallenges.map((item) => (
                  <li
                    key={item}
                    className='flex items-start gap-3 p-3 border-2 border-[#121212] bg-[#F7F7F7]'
                  >
                    <span className='mt-1.5 h-3 w-3 shrink-0 bg-[#D02020] border-2 border-[#121212]' />
                    <span className='text-[0.95rem] font-semibold text-[#121212]/70 leading-snug'>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SlideContainer>
  );
}
