"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

const floodFillPoints = [
  "Efficient for unknown mazes",
  "Replans quickly as new walls are discovered",
  "Low memory and simple to implement on microcontrollers",
  "Strong choice for exploration runs",
];

const dijkstraPoints = [
  "Guarantees the shortest path on a known graph",
  "Strong mathematical foundation in robotics and AI",
  "Useful for optimal final-path planning",
  "Basis for later methods such as A*",
];

const parTakeaways = [
  "shows the trade-off between adaptability and optimality",
  "connects graph theory to real robot behavior",
  "relevant to mobile robot navigation, warehouse robots, and embedded AI",
];

export default function Slide18WhyPARMatters() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-6xl w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              Why <span className='text-[#1040C0]'>Flood Fill</span>
              <span className='text-[#121212]/30'> and </span>
              <span className='text-[#F0C020]'>Dijkstra</span>
              <span className='block text-[#121212]'>Matter to PAR</span>
            </h2>
          </div>
        </AnimatedReveal>

        <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 w-full'>
          <AnimatedReveal delay={0.25}>
            <div className='h-full p-5 border-4 border-[#121212] bg-[#1040C0]/10 shadow-[6px_6px_0px_0px_#121212]'>
              <h3 className=' text-3xl font-black uppercase tracking-tight text-[#121212]'>
                Flood Fill
              </h3>
              <ul className='mt-4 space-y-3'>
                {floodFillPoints.map((point) => (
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
            <div className='h-full p-5 border-4 border-[#121212] bg-[#F0C020]/22 shadow-[6px_6px_0px_0px_#121212]'>
              <h3 className=' text-3xl font-black uppercase tracking-tight text-[#121212]'>
                Dijkstra
              </h3>
              <ul className='mt-4 space-y-3'>
                {dijkstraPoints.map((point) => (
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
              Why PAR Students Should Care
            </p>
            <ul className='mt-3 grid grid-cols-1 md:grid-cols-3 gap-3'>
              {parTakeaways.map((point) => (
                <li
                  key={point}
                  className='flex items-start gap-3 p-3 border-2 border-[#121212] bg-[#F7F7F7]'
                >
                  <span className='mt-1.5 h-3 w-3 shrink-0 border-2 border-[#121212] bg-[#D02020]' />
                  <span className='text-[0.94rem] font-semibold text-[#121212]/70 leading-snug'>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
