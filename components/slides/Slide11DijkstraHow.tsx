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
    text: "Model the maze as a graph: open cells are nodes and passages are weighted edges",
  },
  {
    num: "2",
    text: "Initialize distances so the current cell starts at 0 and all other cells begin at infinity",
  },
  {
    num: "3",
    text: "Repeatedly expand the unvisited node with the smallest known distance",
  },
  {
    num: "4",
    text: "Update neighboring nodes until the center is recovered as the lowest-cost path",
  },
];

const STEP_COLORS = ["#F0C020", "#1040C0", "#D02020", "#F0C020"];

export default function Slide11DijkstraHow() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-8 max-w-6xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            {"Dijkstra's: "}
            <span className='text-[#F0C020]'>How It Works</span>
          </h2>
        </AnimatedReveal>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-2'>
          <div className='flex flex-col gap-5'>
            <StaggerContainer
              className='flex flex-col gap-3'
              staggerDelay={0.15}
              baseDelay={0.2}
            >
              {steps.map((s, i) => (
                <StaggerItem key={s.num} direction='left'>
                  <div className='flex items-center gap-4 p-4 bg-white border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]'>
                    <div
                      className='shrink-0 w-10 h-10 flex items-center justify-center text-lg font-black text-white border-2 border-[#121212]'
                      style={{ backgroundColor: STEP_COLORS[i] }}
                    >
                      {s.num}
                    </div>
                    <p className='text-lg md:text-xl font-bold'>{s.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <AnimatedReveal delay={0.8}>
              <div className='p-4 bg-white border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]'>
                <p className='text-sm text-[#F0C020] mb-3 font-bold uppercase tracking-wider'>
                  Explore mode
                </p>
                <p className='text-base text-[#121212]/70 font-medium leading-relaxed'>
                  In an unknown maze, the robot only knows part of the graph at
                  first. As new walls are discovered, it must re-run Dijkstra
                  on the map it currently knows before choosing the next move.
                </p>
              </div>
            </AnimatedReveal>
          </div>

          <AnimatedReveal delay={0.4} direction='right'>
            <div className='code-block text-base md:text-lg leading-relaxed h-full'>
              <p className='text-[#121212]/30 mb-3 text-sm font-bold uppercase tracking-wider'>
                // Pseudocode
              </p>
              <pre className='text-[#121212]/80'>{`function dijkstra(graph, start, goal):
  dist[start] = 0
  for all other nodes:
    dist[node] = infinity

  while unvisited nodes remain:
    node = node with smallest dist
    if node is goal:
      return reconstructPath(node)

    for each weighted edge from node:
      newDist = dist[node] + weight(edge)
      if newDist < dist[neighbor]:
        dist[neighbor] = newDist
        parent[neighbor] = node`}</pre>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SlideContainer>
  );
}
