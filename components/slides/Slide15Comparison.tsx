"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";

type ComparisonRow = {
  label: string;
  flood: string;
  dijkstra: string;
  winner: "flood" | "dijkstra" | "tie";
};

const rows: ComparisonRow[] = [
  {
    label: "Path optimality",
    flood:
      "Shortest path in cell-count on the known map, but plain flood fill does not model turn or time cost unless extra weighting is added.",
    dijkstra:
      "Exact shortest path on a known graph; with weighted edges it can optimize turns, smoothness, or run-time as well as distance.",
    winner: "dijkstra",
  },
  {
    label: "Computation per update",
    flood:
      "Queue-based BFS at O(V + E); repeated re-floods stay practical on a 16x16 maze and modified flood reduces work further.",
    dijkstra:
      "Priority-queue search adds overhead at O(E log V), though still feasible for 256 cells; A* and early exit reduce expansions.",
    winner: "flood",
  },
  {
    label: "Memory footprint",
    flood:
      "One distance grid, wall flags, and a simple FIFO queue. Very small RAM usage and easy to keep fully static on an MCU.",
    dijkstra:
      "Needs distance, predecessor, visited state, and a heap or min-selection structure. Still modest, but clearly heavier.",
    winner: "flood",
  },
  {
    label: "Implementation complexity",
    flood:
      "Straightforward to code: array queue, wall map, and repeated propagation from the goal. Few moving parts.",
    dijkstra:
      "More bookkeeping: priority queue, decrease-key style updates, predecessor tracing, and more careful tie handling.",
    winner: "flood",
  },
  {
    label: "Unknown maze adaptability",
    flood:
      "Excellent for partial knowledge. Unknown cells can be assumed open, then corrected instantly as new walls are sensed.",
    dijkstra:
      "Works best once the maze is already mapped. On partial maps it must be re-run whenever new walls invalidate the plan.",
    winner: "flood",
  },
  {
    label: "Robustness to change",
    flood:
      "Naturally handles new walls, sensor corrections, and dynamic obstacles by updating the map and flooding again.",
    dijkstra:
      "A changed map can invalidate the planned route; replanning works, but true incremental variants are more complex.",
    winner: "flood",
  },
  {
    label: "Best use-case",
    flood:
      "Exploration run, map building, and repeated decision-making while the mouse is still discovering the maze.",
    dijkstra:
      "Fastest-run planning after the maze is known, especially when turn penalties or richer edge costs matter.",
    winner: "tie",
  },
];

const summaryCards = [
  {
    title: "Why Flood Fill Wins Early",
    theme: "flood",
    body: "The PDF emphasizes that flood fill combines mapping and path guidance in one loop. That makes it ideal during search runs, when the robot must keep moving despite incomplete information.",
  },
  {
    title: "Why Dijkstra Wins Late",
    theme: "dijkstra",
    body: "Once the maze graph is known, Dijkstra or A* becomes the precision tool. It can compute the true optimal path and can incorporate weighted costs for turns or travel time.",
  },
  {
    title: "Report-Level Conclusion",
    theme: "neutral",
    body: "A strong micromouse system uses both: flood fill to explore and stabilize the map, then Dijkstra or A* to produce the final speed-run route.",
  },
];

export default function Slide15Comparison() {
  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-5 max-w-[1400px] w-full'>
        <AnimatedReveal>
          <div className='text-center space-y-3'>
            <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter'>
              <span className='text-[#1040C0]'>Flood Fill</span>
              <span className='text-[#121212]/30 mx-3'>vs.</span>
              <span className='text-[#F0C020]'>{"Dijkstra's"}</span>
            </h2>
            <p className='max-w-4xl text-base md:text-lg text-[#121212]/60 font-medium leading-relaxed'>
              Flood Fill is better during exploration because it updates quickly
              as new walls are discovered, while Dijkstra is better for the
              final run because it computes the most precise optimal path once
              the maze is fully known.
            </p>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.25} className='w-full'>
          <div className='grid grid-cols-[minmax(0,1.75fr)_minmax(320px,0.95fr)] gap-4 w-full items-start'>
            <div className='w-full overflow-hidden border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] bg-white'>
              <table className='w-full table-fixed'>
                <colgroup>
                  <col className='w-[17%]' />
                  <col className='w-[41.5%]' />
                  <col className='w-[41.5%]' />
                </colgroup>
                <thead>
                  <tr className='bg-[#121212] text-white'>
                    <th className='p-3 text-left text-sm font-bold uppercase tracking-[0.2em]'>
                      Criterion
                    </th>
                    <th className='p-3 text-left text-sm font-bold uppercase tracking-[0.2em] border-l-2 border-white/20'>
                      Flood Fill
                    </th>
                    <th className='p-3 text-left text-sm font-bold uppercase tracking-[0.2em] border-l-2 border-white/20'>
                      {"Dijkstra's"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-t-2 border-[#121212] ${
                        i % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]"
                      }`}
                    >
                      <td className='p-3 align-top text-[0.8rem] md:text-[0.84rem] leading-snug font-black uppercase tracking-wide text-[#121212]/70 border-r-2 border-[#121212]'>
                        {row.label}
                      </td>
                      <td
                        className={`p-3 align-top border-r-2 border-[#121212] ${
                          row.winner === "flood"
                            ? "bg-[#1040C0]/10"
                            : row.winner === "tie"
                              ? "bg-[#121212]/3"
                              : ""
                        }`}
                      >
                        <p
                          className={`text-[0.78rem] md:text-[0.84rem] leading-snug font-semibold ${
                            row.winner === "flood"
                              ? "text-[#1040C0]"
                              : "text-[#121212]/65"
                          }`}
                        >
                          {row.flood}
                        </p>
                      </td>
                      <td
                        className={`p-3 align-top ${
                          row.winner === "dijkstra"
                            ? "bg-[#F0C020]/18"
                            : row.winner === "tie"
                              ? "bg-[#121212]/3"
                              : ""
                        }`}
                      >
                        <p
                          className={`text-[0.78rem] md:text-[0.84rem] leading-snug font-semibold ${
                            row.winner === "dijkstra"
                              ? "text-[#121212]"
                              : "text-[#121212]/65"
                          }`}
                        >
                          {row.dijkstra}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className='flex flex-col gap-4'>
              {summaryCards.map((card, i) => (
                <div
                  key={card.title}
                  className={`p-5 border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] ${
                    card.theme === "flood"
                      ? "bg-[#1040C0]/10"
                      : card.theme === "dijkstra"
                        ? "bg-[#F0C020]/20"
                        : "bg-white"
                  }`}
                >
                  <p
                    className={`text-xs uppercase tracking-[0.22em] font-black ${
                      card.theme === "flood"
                        ? "text-[#1040C0]"
                        : card.theme === "dijkstra"
                          ? "text-[#8A6500]"
                          : "text-[#121212]/45"
                    }`}
                  >
                    {i === 0
                      ? "Exploration Phase"
                      : i === 1
                        ? "Fastest Run"
                        : "Recommended Strategy"}
                  </p>
                  <h3 className='mt-2 text-xl font-black uppercase tracking-tight text-[#121212]'>
                    {card.title}
                  </h3>
                  <p className='mt-2 text-[0.92rem] leading-relaxed font-medium text-[#121212]/70'>
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </SlideContainer>
  );
}
