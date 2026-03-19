"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

const strengths = [
  "Controlled and repeatable benchmark for autonomous navigation",
  "Integrates sensing, mapping, planning, replanning, and motion control",
  "Low-cost platform for testing algorithms quantitatively",
];

const weaknesses = [
  "Simplified grid world compared to real unstructured environments",
  "Focuses mainly on 2D navigation, not broader robotics tasks like manipulation",
  "Performance in mazes does not fully reflect real-world perception complexity",
];

const evaluationPoints = [
  "Micromouse is highly effective for studying autonomous navigation algorithms",
  "Its main value is as a focused research and teaching platform, not as a model of all robotics",
];

export default function Slide20EvaluationMicromouse() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-6xl w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              Evaluation of Micromouse
              <span className='block text-[#D02020]'>
                as a Robotics Platform
              </span>
            </h2>
          </div>
        </AnimatedReveal>

        <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 w-full'>
          <AnimatedReveal delay={0.25}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#1040C0]/10 shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#1040C0]'>
                Strengths
              </p>
              <ul className='mt-4 space-y-3'>
                {strengths.map((point) => (
                  <li
                    key={point}
                    className='flex items-start gap-3 text-[0.97rem] md:text-[1rem] font-semibold text-[#121212]/72 leading-relaxed'
                  >
                    <span className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212] bg-[#1040C0]' />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.4}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#F0C020]/20 shadow-[6px_6px_0px_0px_#121212]'>
              <p className='text-xs uppercase tracking-[0.22em] font-black text-[#8A6500]'>
                Weaknesses
              </p>
              <ul className='mt-4 space-y-3'>
                {weaknesses.map((point) => (
                  <li
                    key={point}
                    className='flex items-start gap-3 text-[0.97rem] md:text-[1rem] font-semibold text-[#121212]/72 leading-relaxed'
                  >
                    <span className='mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#121212] bg-[#F0C020]' />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>
        </div>

        <AnimatedReveal delay={0.55} className='w-full'>
          <div className='w-full p-5 border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
            <p className='text-xs uppercase tracking-[0.22em] font-black text-[#D02020]'>
              Evaluation
            </p>
            <ul className='mt-3 space-y-3'>
              {evaluationPoints.map((point) => (
                <li
                  key={point}
                  className='flex items-start gap-3 text-[0.97rem] md:text-[1rem] font-semibold text-[#121212]/72 leading-relaxed'
                >
                  <span className='mt-2 h-3 w-3 shrink-0 border-2 border-[#121212] bg-[#D02020]' />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
