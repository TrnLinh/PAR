"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import SlideContainer from "@/components/presentation/SlideContainer";
import MazeCanvas from "@/components/demos/MazeCanvas";
import StatsPanel from "@/components/demos/StatsPanel";
import DemoLegend from "@/components/demos/DemoLegend";
import { generateMaze } from "@/lib/maze/generator";
import { floodFillExplore, floodFillFastRun } from "@/lib/algorithms/floodFill";
import { dijkstraExplore, dijkstraFastRun } from "@/lib/algorithms/dijkstra";
import { DemoState, GridSize } from "@/lib/maze/types";

type SpeedMultiplier = 1 | 2 | 4 | 8 | 16;

export default function Slide16Race() {
  const [gridSize, setGridSize] = useState<GridSize>(9);
  const [maze, setMaze] = useState(() => generateMaze(9, "medium"));
  const [mode, setMode] = useState<"explore" | "fast_run">("explore");
  const [speed, setSpeed] = useState<SpeedMultiplier>(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const [ffState, setFfState] = useState<DemoState | null>(null);
  const [djState, setDjState] = useState<DemoState | null>(null);

  const ffGenRef = useRef<Generator<DemoState, DemoState, void> | null>(null);
  const djGenRef = useRef<Generator<DemoState, DemoState, void> | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPlayingRef = useRef(false);
  const speedRef = useRef<SpeedMultiplier>(1);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    if (!isPlayingRef.current) return;

    const stepsPerTick = speedRef.current;
    let ffDone = !ffGenRef.current;
    let djDone = !djGenRef.current;

    for (let i = 0; i < stepsPerTick; i++) {
      if (ffGenRef.current && !ffDone) {
        const r = ffGenRef.current.next();
        setFfState(r.value);
        if (r.done) {
          ffDone = true;
          ffGenRef.current = null;
        }
      }
      if (djGenRef.current && !djDone) {
        const r = djGenRef.current.next();
        setDjState(r.value);
        if (r.done) {
          djDone = true;
          djGenRef.current = null;
        }
      }
    }

    if (ffDone && djDone) {
      setIsPlaying(false);
      return;
    }
    timerRef.current = setTimeout(tick, 50);
  }, []);

  const play = useCallback(() => {
    if (!ffGenRef.current) {
      ffGenRef.current =
        mode === "explore" ? floodFillExplore(maze) : floodFillFastRun(maze);
    }
    if (!djGenRef.current) {
      djGenRef.current =
        mode === "explore" ? dijkstraExplore(maze) : dijkstraFastRun(maze);
    }
    setIsPlaying(true);
    timerRef.current = setTimeout(tick, 50);
  }, [maze, mode, tick]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
    ffGenRef.current = null;
    djGenRef.current = null;
    setFfState(null);
    setDjState(null);
  }, [clearTimer]);

  const randomize = useCallback(() => {
    reset();
    const newMaze = generateMaze(gridSize, "medium");
    setMaze(newMaze);
  }, [gridSize, reset]);

  const changeSize = useCallback(
    (size: GridSize) => {
      setGridSize(size);
      setIsPlaying(false);
      clearTimer();
      ffGenRef.current = null;
      djGenRef.current = null;
      setFfState(null);
      setDjState(null);
      setMaze(generateMaze(size, "medium"));
    },
    [clearTimer],
  );

  const switchMode = useCallback(
    (m: "explore" | "fast_run") => {
      setMode(m);
      reset();
    },
    [reset],
  );

  const cycleSpeed = useCallback(() => {
    setSpeed((s) => {
      const speeds: SpeedMultiplier[] = [1, 2, 4, 8, 16];
      const idx = speeds.indexOf(s);
      return speeds[(idx + 1) % speeds.length];
    });
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const SIZES: GridSize[] = [5, 9, 16, 20];

  return (
    <SlideContainer className='justify-start! px-6! pb-24! pt-6!'>
      <div className='flex h-full min-h-0 w-full max-w-7xl flex-col gap-4 overflow-hidden'>
        <div className='shrink-0'>
          <p className='text-sm uppercase tracking-[0.28em] text-[#D02020]/50 font-bold'>
            Live Comparison
          </p>
          <div className='mt-2 flex items-end justify-between gap-6'>
            <div>
              <h2 className='text-3xl font-black uppercase tracking-tighter xl:text-4xl'>
                Algorithm <span className='text-[#D02020]'>Race</span>
              </h2>
              <p className='mt-1.5 max-w-3xl text-base text-[#121212]/50 xl:text-lg font-medium'>
                Same maze. Same unknown start. Two classic planning strategies.
              </p>
            </div>
          </div>
        </div>

        <div className='grid flex-1 min-h-0 w-full gap-4 lg:grid-cols-2'>
          <div className='flex min-h-0 flex-col gap-1.5 border-4 border-[#121212] bg-white p-3'>
            <div className='flex items-center justify-between'>
              <h3 className='text-lg font-black uppercase text-[#1040C0] shrink-0'>
                Flood Fill
              </h3>
              <span className='border-2 border-[#121212] bg-[#1040C0] px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white font-bold'>
                Value Map
              </span>
            </div>
            <div className='flex-1 min-h-0 w-full'>
              <MazeCanvas
                maze={maze}
                state={ffState}
                options={{
                  showDiscoveredWalls: true,
                  showExplored: true,
                  showFinalPath: true,
                  showFloodValues: false,
                  accentColor: "#1040C0",
                  accentDim: "#1040C033",
                  mouseColor: "#1040C0",
                  pathColor: "#1040C0",
                }}
                className='h-full min-h-[260px] w-full'
              />
            </div>
            <div className='shrink-0 w-full'>
              <StatsPanel state={ffState} accentColor='#1040C0' />
            </div>
          </div>

          <div className='flex min-h-0 flex-col gap-1.5 border-4 border-[#121212] bg-white p-3'>
            <div className='flex items-center justify-between'>
              <h3 className='text-lg font-black uppercase text-[#F0C020] shrink-0'>
                {"Dijkstra's"}
              </h3>
              <span className='border-2 border-[#121212] bg-[#F0C020] px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#121212] font-bold'>
                Shortest Path
              </span>
            </div>
            <div className='flex-1 min-h-0 w-full'>
              <MazeCanvas
                maze={maze}
                state={djState}
                options={{
                  showDiscoveredWalls: true,
                  showExplored: true,
                  showFinalPath: true,
                  showFloodValues: false,
                  accentColor: "#F0C020",
                  accentDim: "#F0C02033",
                  mouseColor: "#F0C020",
                  pathColor: "#F0C020",
                }}
                className='h-full min-h-[260px] w-full'
              />
            </div>
            <div className='shrink-0 w-full'>
              <StatsPanel
                state={djState}
                accentColor='#F0C020'
                showGraphNodes
              />
            </div>
          </div>
        </div>

        <div className='shrink-0 flex flex-wrap items-center justify-center gap-3 border-4 border-[#121212] bg-white p-3 shadow-[4px_4px_0px_0px_#121212]'>
          <div className='flex overflow-hidden border-2 border-[#121212]'>
            <button
              onClick={() => switchMode("explore")}
              className={`px-4 py-2 text-sm font-bold uppercase transition-all duration-200 ${
                mode === "explore"
                  ? "bg-[#121212] text-white"
                  : "bg-white text-[#121212]/40 hover:text-[#121212]/70"
              }`}
            >
              Explore
            </button>
            <button
              onClick={() => switchMode("fast_run")}
              className={`px-4 py-2 text-sm font-bold uppercase transition-all duration-200 border-l-2 border-[#121212] ${
                mode === "fast_run"
                  ? "bg-[#121212] text-white"
                  : "bg-white text-[#121212]/40 hover:text-[#121212]/70"
              }`}
            >
              Fast Run
            </button>
          </div>

          <div className='w-0.5 h-6 bg-[#121212]' />

          {isPlaying ? (
            <button
              onClick={pause}
              className='px-5 py-2 bg-[#E0E0E0] border-2 border-[#121212] text-base font-bold uppercase shadow-[3px_3px_0px_0px_#121212] transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
            >
              Pause
            </button>
          ) : (
            <button
              onClick={play}
              className='px-5 py-2 bg-[#D02020] text-white border-2 border-[#121212] text-base font-bold uppercase shadow-[3px_3px_0px_0px_#121212] transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
            >
              Start Both
            </button>
          )}

          <button
            onClick={reset}
            className='px-4 py-2 bg-white border-2 border-[#121212] text-base font-bold uppercase shadow-[3px_3px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            Reset
          </button>

          <div className='w-0.5 h-6 bg-[#121212]' />

          <button
            onClick={cycleSpeed}
            className='min-w-16 bg-white border-2 border-[#121212] px-4 py-2 text-base font-mono font-bold shadow-[3px_3px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            {speed}x
          </button>

          <div className='w-0.5 h-6 bg-[#121212]' />

          <div className='flex overflow-hidden border-2 border-[#121212]'>
            {SIZES.map((s, idx) => (
              <button
                key={s}
                onClick={() => changeSize(s)}
                className={`px-3 py-2 text-sm font-bold uppercase transition-all duration-200 ${idx > 0 ? "border-l-2 border-[#121212]" : ""} ${
                  gridSize === s
                    ? "bg-[#121212] text-white"
                    : "bg-white text-[#121212]/40 hover:text-[#121212]/70"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            onClick={randomize}
            className='px-4 py-2 bg-[#F0C020] border-2 border-[#121212] text-base font-bold uppercase shadow-[3px_3px_0px_0px_#121212] transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            Randomize
          </button>
        </div>
      </div>
    </SlideContainer>
  );
}
