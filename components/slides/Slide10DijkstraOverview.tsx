"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

export default function Slide10DijkstraOverview() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center text-center gap-8 max-w-6xl w-full'>
        <AnimatedReveal>
          <p className='text-lg text-[#F0C020]/70 uppercase tracking-widest font-bold'>
            Algorithm 2
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.15}>
          <h2 className='text-6xl md:text-7xl font-black uppercase tracking-tighter text-[#F0C020]'>
            {"Dijkstra's Algorithm"}
          </h2>
        </AnimatedReveal>
        <AnimatedReveal delay={0.4}>
          <p className='text-2xl md:text-3xl text-[#121212]/60 font-medium max-w-3xl leading-relaxed'>
            A foundational{" "}
            <span className='text-[#121212] font-bold'>
              shortest-path algorithm
            </span>{" "}
            that acts as the Micromouse&apos;s{" "}
            <span className='text-[#F0C020] font-bold'>
              decision-making brain
            </span>
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={0.55}>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'>
            <div className='p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] text-left'>
              <p className='text-lg md:text-xl text-[#121212]/75 font-medium leading-relaxed'>
                Dijkstra&apos;s algorithm is one of the most famous and
                foundational algorithms in computer science. In Micromouse, it
                is the mathematical brain used to find the shortest path from
                the robot&apos;s current location to the center of the maze.
              </p>
            </div>
            <div className='p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] text-left'>
              <p className='text-lg md:text-xl text-[#121212]/75 font-medium leading-relaxed'>
                The maze is modeled as a grid graph where each open cell is a
                node, each passage is an edge, and each edge has a cost. The
                algorithm keeps track of the shortest known distance to every
                reachable node and chooses the path with the lowest total cost.
              </p>
            </div>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.7}>
          <div className='mt-4 p-6 bg-white border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] flex flex-col items-center justify-center'>
            <svg
              width='480'
              height='200'
              viewBox='0 0 480 200'
              className='w-full max-w-lg'
            >
              <line
                x1='60'
                y1='100'
                x2='160'
                y2='40'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='60'
                y1='100'
                x2='160'
                y2='160'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='160'
                y1='40'
                x2='300'
                y2='40'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='160'
                y1='160'
                x2='300'
                y2='160'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='160'
                y1='40'
                x2='300'
                y2='160'
                stroke='#12121210'
                strokeWidth='1.5'
              />
              <line
                x1='300'
                y1='40'
                x2='420'
                y2='100'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='300'
                y1='160'
                x2='420'
                y2='100'
                stroke='#12121220'
                strokeWidth='2'
              />
              <line
                x1='60'
                y1='100'
                x2='160'
                y2='40'
                stroke='#F0C020'
                strokeWidth='3'
              />
              <line
                x1='160'
                y1='40'
                x2='300'
                y2='40'
                stroke='#F0C020'
                strokeWidth='3'
              />
              <line
                x1='300'
                y1='40'
                x2='420'
                y2='100'
                stroke='#F0C020'
                strokeWidth='3'
              />
              <text
                x='100'
                y='58'
                fill='#121212'
                opacity='0.5'
                fontSize='16'
                fontFamily='monospace'
                fontWeight='bold'
                textAnchor='middle'
              >
                1.0
              </text>
              <text
                x='100'
                y='148'
                fill='#121212'
                opacity='0.3'
                fontSize='16'
                fontFamily='monospace'
                textAnchor='middle'
              >
                1.5
              </text>
              <text
                x='230'
                y='30'
                fill='#121212'
                opacity='0.5'
                fontSize='16'
                fontFamily='monospace'
                fontWeight='bold'
                textAnchor='middle'
              >
                1.0
              </text>
              <text
                x='230'
                y='175'
                fill='#121212'
                opacity='0.3'
                fontSize='16'
                fontFamily='monospace'
                textAnchor='middle'
              >
                2.0
              </text>
              <text
                x='370'
                y='58'
                fill='#121212'
                opacity='0.5'
                fontSize='16'
                fontFamily='monospace'
                fontWeight='bold'
                textAnchor='middle'
              >
                1.0
              </text>
              <text
                x='370'
                y='148'
                fill='#121212'
                opacity='0.3'
                fontSize='16'
                fontFamily='monospace'
                textAnchor='middle'
              >
                1.5
              </text>
              <rect
                x='44'
                y='84'
                width='32'
                height='32'
                fill='#1040C020'
                stroke='#1040C0'
                strokeWidth='2'
              />
              <text
                x='60'
                y='105'
                fill='#1040C0'
                fontSize='14'
                fontWeight='bold'
                textAnchor='middle'
              >
                S
              </text>
              <rect
                x='146'
                y='26'
                width='28'
                height='28'
                fill='#F0C02020'
                stroke='#F0C020'
                strokeWidth='2'
              />
              <rect
                x='146'
                y='146'
                width='28'
                height='28'
                fill='#12121208'
                stroke='#12121230'
                strokeWidth='1.5'
              />
              <rect
                x='286'
                y='26'
                width='28'
                height='28'
                fill='#F0C02020'
                stroke='#F0C020'
                strokeWidth='2'
              />
              <rect
                x='286'
                y='146'
                width='28'
                height='28'
                fill='#12121208'
                stroke='#12121230'
                strokeWidth='1.5'
              />
              <rect
                x='404'
                y='84'
                width='32'
                height='32'
                fill='#F0C02020'
                stroke='#F0C020'
                strokeWidth='2'
              />
              <text
                x='420'
                y='105'
                fill='#F0C020'
                fontSize='14'
                fontWeight='bold'
                textAnchor='middle'
              >
                G
              </text>
            </svg>
            <p className='text-sm text-[#121212]/40 mt-4 font-bold uppercase tracking-wider'>
              Model the maze as a weighted graph and choose the route with the
              lowest total cost to the goal
            </p>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
