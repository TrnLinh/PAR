"use client";
import { useState, useCallback, useMemo } from "react";
import SlideContainer from "@/components/presentation/SlideContainer";
import MazeCanvas from "@/components/demos/MazeCanvas";
import { useAlgorithmRunner } from "@/lib/hooks/useAlgorithmRunner";
import { floodFillExplore, floodFillFastRun } from "@/lib/algorithms/floodFill";
import type { Maze, GridSize, Difficulty, DemoState } from "@/lib/maze/types";
import { BsPauseFill, BsPlayFill, BsShuffle } from "react-icons/bs";

const ACCENT = "#1040C0";
const GRID_SIZES: GridSize[] = [5, 9, 16, 20];
const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export default function Slide07FloodFillDemo() {
  const [showFloodValues, setShowFloodValues] = useState(true);
  const [showExplored, setShowExplored] = useState(true);
  const [showPath, setShowPath] = useState(true);
  const [showWalls, setShowWalls] = useState(true);
  const [showFrontier, setShowFrontier] = useState(true);

  const createExplore = useCallback((maze: Maze) => floodFillExplore(maze), []);
  const createFastRun = useCallback((maze: Maze) => floodFillFastRun(maze), []);

  const runner = useAlgorithmRunner({
    createExploreGenerator: createExplore,
    createFastRunGenerator: createFastRun,
    initialSize: 9,
  });

  const canvasOptions = useMemo(
    () => ({
      showFloodValues,
      showExplored,
      showFinalPath: showPath,
      showOptimalPath: showPath,
      showDiscoveredWalls: showWalls,
      showFrontier,
      accentColor: ACCENT,
      accentDim: "#1040C033",
      mouseColor: ACCENT,
      pathColor: ACCENT,
      optimalPathColor: "#198754",
    }),
    [showFloodValues, showExplored, showPath, showWalls, showFrontier],
  );

  return (
    <SlideContainer className='justify-start! px-6! pb-24! pt-6!'>
      <div className='flex h-full min-h-0 w-full max-w-7xl flex-col gap-4 overflow-hidden'>
        <div className='shrink-0'>
          <p className='text-sm uppercase tracking-[0.28em] text-[#1040C0]/50 font-bold'>
            Interactive Demo
          </p>
          <div className='mt-2 flex items-end justify-between gap-6'>
            <div>
              <h2 className='text-3xl font-black uppercase tracking-tighter xl:text-4xl'>
                <span className='text-[#1040C0]'>Flood Fill</span>
                <span className='text-[#121212]/30'> in an unknown maze</span>
              </h2>
              <p className='mt-1.5 max-w-3xl text-base text-[#121212]/50 xl:text-lg font-medium'>
                Watch the robot reveal cells, rebuild the distance field, and
                descend toward the goal.
              </p>
            </div>
            <div className='hidden border-2 border-[#121212] bg-[#1040C0] px-4 py-2 text-sm text-white font-bold uppercase tracking-wider lg:block'>
              Best for exploration
            </div>
          </div>
        </div>

        <div className='grid flex-1 min-h-0 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.7fr)]'>
          <div className='min-h-0'>
            <MazeCanvas
              maze={runner.maze}
              state={runner.state}
              options={canvasOptions}
              className='h-full min-h-[320px] w-full'
            />
          </div>

          <CompactPanel
            state={runner.state}
            overlays={{
              showFloodValues,
              setShowFloodValues,
              showWalls,
              setShowWalls,
              showExplored,
              setShowExplored,
              showFrontier,
              setShowFrontier,
              showPath,
              setShowPath,
            }}
            isPlaying={runner.isPlaying}
            speed={runner.speed}
            mode={runner.mode}
            gridSize={runner.gridSize}
            difficulty={runner.difficulty}
            onPlay={runner.play}
            onPause={runner.pause}
            onStep={runner.step}
            onReset={runner.reset}
            onRandomize={runner.randomize}
            onCycleSpeed={runner.cycleSpeed}
            onChangeSize={runner.changeSize}
            onSwitchMode={runner.switchMode}
            onChangeDifficulty={runner.changeDifficulty}
          />
        </div>
      </div>
    </SlideContainer>
  );
}

interface OverlayState {
  showFloodValues: boolean;
  setShowFloodValues: (v: boolean) => void;
  showWalls: boolean;
  setShowWalls: (v: boolean) => void;
  showExplored: boolean;
  setShowExplored: (v: boolean) => void;
  showFrontier: boolean;
  setShowFrontier: (v: boolean) => void;
  showPath: boolean;
  setShowPath: (v: boolean) => void;
}

interface CompactPanelProps {
  state: DemoState | null;
  overlays: OverlayState;
  isPlaying: boolean;
  speed: number;
  mode: "explore" | "fast_run";
  gridSize: GridSize;
  difficulty: Difficulty;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onRandomize: () => void;
  onCycleSpeed: () => void;
  onChangeSize: (s: GridSize) => void;
  onSwitchMode: (m: "explore" | "fast_run") => void;
  onChangeDifficulty: (d: Difficulty) => void;
}

function CompactPanel({
  state,
  overlays,
  isPlaying,
  speed,
  mode,
  gridSize,
  difficulty,
  onPlay,
  onPause,
  onStep,
  onReset,
  onRandomize,
  onCycleSpeed,
  onChangeSize,
  onSwitchMode,
  onChangeDifficulty,
}: CompactPanelProps) {
  return (
    <div className='flex min-h-0 flex-col overflow-y-auto border-4 border-[#121212] bg-white shadow-[6px_6px_0px_0px_#121212]'>
      <div className='px-4 py-3'>
        {!state ? (
          <p className='text-sm text-[#121212]/40 font-medium'>
            Press Start to begin the simulation
          </p>
        ) : (
          <>
            <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm'>
              <span className='font-bold uppercase' style={{ color: ACCENT }}>
                {state.mode === "exploring"
                  ? "Exploring"
                  : state.mode === "fast_run"
                    ? "Fast Run"
                    : state.mode === "done"
                      ? "Done"
                      : "Idle"}
              </span>
              <Separator />
              <StatInline label='Steps' value={state.steps} />
              <Separator />
              <StatInline label='Turns' value={state.turns} />
              <Separator />
              <StatInline label='Explored' value={state.cellsExplored} />
              <Separator />
              <StatInline
                label='Cost'
                value={
                  state.finalRunCost > 0 ? state.finalRunCost.toFixed(1) : "—"
                }
                color='#F0C020'
              />
            </div>
            {state.statusText && (
              <p className='mt-1.5 text-xs text-[#121212]/40 font-medium'>
                {state.statusText}
              </p>
            )}
          </>
        )}
      </div>

      <hr className='border-[#121212] border-t-2' />

      <div className='px-4 py-3'>
        <p className='mb-2 text-[10px] uppercase tracking-[0.22em] text-[#121212]/40 font-bold'>
          Layers
        </p>
        <div className='grid grid-cols-3 gap-x-2 gap-y-1.5'>
          <LegendDot color='#1040C0' label='Start' />
          <LegendDot color='#F0C020' label='Goal' />
          <LegendDot color='#999999' label='Unknown' />
          <OverlayToggle
            color={ACCENT}
            label='Flood'
            checked={overlays.showFloodValues}
            onChange={overlays.setShowFloodValues}
          />
          <OverlayToggle
            color={ACCENT}
            label='Walls'
            checked={overlays.showWalls}
            onChange={overlays.setShowWalls}
          />
          <OverlayToggle
            color={ACCENT}
            label='Explored'
            checked={overlays.showExplored}
            onChange={overlays.setShowExplored}
          />
          <OverlayToggle
            color='#D02020'
            label='Frontier'
            checked={overlays.showFrontier}
            onChange={overlays.setShowFrontier}
          />
          <OverlayToggle
            color={ACCENT}
            label='Route'
            checked={overlays.showPath}
            onChange={overlays.setShowPath}
          />
        </div>
      </div>

      <hr className='border-[#121212] border-t-2' />

      <div className='flex flex-col gap-2 px-4 py-3'>
        <div className='flex items-center gap-1.5'>
          <div className='flex overflow-hidden border-2 border-[#121212]'>
            <ModeBtn
              active={mode === "explore"}
              onClick={() => onSwitchMode("explore")}
              label='Explore'
            />
            <ModeBtn
              active={mode === "fast_run"}
              onClick={() => onSwitchMode("fast_run")}
              label='Fast Run'
            />
          </div>
          <div className='ml-auto'>
            {isPlaying ? (
              <button
                onClick={onPause}
                className='flex items-center gap-1.5 bg-[#E0E0E0] border-2 border-[#121212] px-3 py-1.5 text-sm font-bold uppercase transition-all duration-200 shadow-[2px_2px_0px_0px_#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
              >
                <PauseIcon /> Pause
              </button>
            ) : (
              <button
                onClick={onPlay}
                className='flex items-center gap-1.5 border-2 border-[#121212] px-3 py-1.5 text-sm font-bold uppercase text-white transition-all duration-200 shadow-[2px_2px_0px_0px_#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                style={{ backgroundColor: ACCENT }}
              >
                <PlayIcon /> Start
              </button>
            )}
          </div>
        </div>

        <div className='flex items-center gap-1.5'>
          <button
            onClick={onStep}
            className='bg-white border-2 border-[#121212] px-3 py-1.5 text-sm font-bold uppercase transition-all duration-200 shadow-[2px_2px_0px_0px_#121212] hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            Step
          </button>
          <button
            onClick={onReset}
            className='bg-white border-2 border-[#121212] px-3 py-1.5 text-sm font-bold uppercase transition-all duration-200 shadow-[2px_2px_0px_0px_#121212] hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            Reset
          </button>
          <button
            onClick={onCycleSpeed}
            className='ml-auto min-w-12 bg-white border-2 border-[#121212] px-3 py-1.5 text-center font-mono text-sm font-bold shadow-[2px_2px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            {speed}x
          </button>
        </div>

        <div className='flex items-center gap-1.5'>
          <div className='flex overflow-hidden border-2 border-[#121212]'>
            {GRID_SIZES.map((s, idx) => (
              <button
                key={s}
                onClick={() => onChangeSize(s)}
                className={`px-2.5 py-1.5 text-xs font-bold uppercase transition-all duration-200 ${idx > 0 ? "border-l-2 border-[#121212]" : ""} ${gridSize === s ? "bg-[#121212] text-white" : "bg-white text-[#121212]/50 hover:text-[#121212]/80 hover:bg-[#E0E0E0]"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={onRandomize}
            className='ml-auto flex items-center gap-1.5 bg-[#F0C020] border-2 border-[#121212] px-3 py-1.5 text-sm font-bold uppercase transition-all duration-200 shadow-[2px_2px_0px_0px_#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          >
            <ShuffleIcon />
            Rand
          </button>
        </div>

        <div className='flex items-center gap-1.5'>
          <div className='flex overflow-hidden border-2 border-[#121212]'>
            {DIFFICULTIES.map((d, idx) => (
              <button
                key={d}
                onClick={() => onChangeDifficulty(d)}
                className={`px-3 py-1.5 text-xs font-bold capitalize transition-all duration-200 ${idx > 0 ? "border-l-2 border-[#121212]" : ""} ${difficulty === d ? "bg-[#121212] text-white" : "bg-white text-[#121212]/50 hover:text-[#121212]/80 hover:bg-[#E0E0E0]"}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Separator() {
  return <span className='text-[#121212]/20 font-black'>·</span>;
}

function StatInline({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <span className='text-[#121212]/60'>
      <span className='text-[10px] uppercase tracking-wider text-[#121212]/40 font-bold'>
        {label}{" "}
      </span>
      <span
        className='font-mono font-bold tabular-nums'
        style={color ? { color } : undefined}
      >
        {value}
      </span>
    </span>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className='flex items-center gap-1.5 py-0.5 text-xs text-[#121212]/60 font-medium'>
      <span className='h-2 w-2 shrink-0' style={{ backgroundColor: color }} />
      {label}
    </div>
  );
}

function OverlayToggle({
  color,
  label,
  checked,
  onChange,
}: {
  color: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className='flex cursor-pointer items-center gap-1.5 py-0.5 text-xs text-[#121212]/60 select-none font-medium'>
      <input
        type='checkbox'
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className='h-3 w-3 accent-[#1040C0]'
      />
      <span className='h-2 w-2 shrink-0' style={{ backgroundColor: color }} />
      {label}
    </label>
  );
}

function ModeBtn({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm font-bold uppercase transition-all duration-200 ${active ? "text-white" : "bg-[#E0E0E0] text-[#121212]/50 hover:text-[#121212]/80"}`}
      style={active ? { backgroundColor: ACCENT, color: "#fff" } : undefined}
    >
      {label}
    </button>
  );
}

function PlayIcon() {
  return <BsPlayFill size={12} />;
}

function PauseIcon() {
  return <BsPauseFill size={12} />;
}

function ShuffleIcon() {
  return <BsShuffle size={12} />;
}
