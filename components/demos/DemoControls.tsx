"use client";
import { GridSize, Difficulty } from "@/lib/maze/types";
import { BsPauseFill, BsPlayFill, BsShuffle } from "react-icons/bs";

interface DemoControlsProps {
  isPlaying: boolean;
  speed: number;
  mode: "explore" | "fast_run";
  gridSize: GridSize;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStep: () => void;
  onRandomize: () => void;
  onCycleSpeed: () => void;
  onChangeSize: (size: GridSize) => void;
  onSwitchMode: (mode: "explore" | "fast_run") => void;
  accentColor?: string;
  showDifficulty?: boolean;
  difficulty?: Difficulty;
  onChangeDifficulty?: (d: Difficulty) => void;
  extraControls?: React.ReactNode;
}

const GRID_SIZES: GridSize[] = [5, 9, 16, 20];

export default function DemoControls({
  isPlaying,
  speed,
  mode,
  gridSize,
  onPlay,
  onPause,
  onReset,
  onStep,
  onRandomize,
  onCycleSpeed,
  onChangeSize,
  onSwitchMode,
  accentColor = "#1040C0",
  showDifficulty = false,
  difficulty = "medium",
  onChangeDifficulty,
  extraControls,
}: DemoControlsProps) {
  return (
    <div className="border-4 border-[#121212] bg-white p-4 shadow-[6px_6px_0px_0px_#121212]">
      <div className="flex flex-wrap items-center gap-3 justify-center">
      <div className="flex overflow-hidden border-2 border-[#121212]">
        <button
          onClick={() => onSwitchMode("explore")}
          className={`px-5 py-3 text-lg font-bold uppercase tracking-wider transition-all duration-200 ${
            mode === "explore"
              ? "text-white"
              : "bg-[#E0E0E0] text-[#121212]/50 hover:text-[#121212]/80"
          }`}
          style={mode === "explore" ? { backgroundColor: accentColor, color: "#fff" } : {}}
        >
          Explore
        </button>
        <button
          onClick={() => onSwitchMode("fast_run")}
          className={`px-5 py-3 text-lg font-bold uppercase tracking-wider transition-all duration-200 border-l-2 border-[#121212] ${
            mode === "fast_run"
              ? "text-white"
              : "bg-[#E0E0E0] text-[#121212]/50 hover:text-[#121212]/80"
          }`}
          style={mode === "fast_run" ? { backgroundColor: accentColor, color: "#fff" } : {}}
        >
          Fast Run
        </button>
      </div>

      <div className="w-0.5 h-8 bg-[#121212]" />

      {isPlaying ? (
        <button
          onClick={onPause}
          className="px-6 py-3 bg-[#E0E0E0] border-2 border-[#121212] text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 hover:bg-[#D0D0D0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center gap-2"
        >
          <BsPauseFill size={16} />
          Pause
        </button>
      ) : (
        <button
          onClick={onPlay}
          className="px-6 py-3 text-white border-2 border-[#121212] text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center gap-2"
          style={{ backgroundColor: accentColor }}
        >
          <BsPlayFill size={16} />
          Start
        </button>
      )}

      <button
        onClick={onStep}
        className="px-5 py-3 bg-white border-2 border-[#121212] text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        Step
      </button>

      <button
        onClick={onReset}
        className="px-5 py-3 bg-white border-2 border-[#121212] text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        Reset
      </button>

      <div className="w-0.5 h-8 bg-[#121212]" />

      <button
        onClick={onCycleSpeed}
        className="min-w-22 bg-white border-2 border-[#121212] px-5 py-3 text-lg font-mono font-bold shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 hover:bg-[#E0E0E0] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        {speed}x
      </button>

      <div className="w-0.5 h-8 bg-[#121212]" />

      <div className="flex overflow-hidden border-2 border-[#121212]">
        {GRID_SIZES.map((size, i) => (
          <button
            key={size}
            onClick={() => onChangeSize(size)}
            className={`px-4 py-3 text-base font-bold uppercase transition-all duration-200 ${i > 0 ? "border-l-2 border-[#121212]" : ""} ${
              gridSize === size
                ? "bg-[#121212] text-white"
                : "bg-white text-[#121212]/50 hover:text-[#121212]/80 hover:bg-[#E0E0E0]"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      <button
        onClick={onRandomize}
        className="px-5 py-3 bg-[#F0C020] border-2 border-[#121212] text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 hover:bg-[#e0b020] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center gap-2"
      >
        <BsShuffle size={16} />
        Rand
      </button>

      {showDifficulty && onChangeDifficulty && (
        <>
          <div className="w-0.5 h-8 bg-[#121212]" />
          <div className="flex overflow-hidden border-2 border-[#121212]">
            {(["easy", "medium", "hard"] as Difficulty[]).map((d, i) => (
              <button
                key={d}
                onClick={() => onChangeDifficulty(d)}
                className={`px-4 py-3 text-base font-bold uppercase transition-all duration-200 ${i > 0 ? "border-l-2 border-[#121212]" : ""} ${
                  difficulty === d
                    ? "bg-[#121212] text-white"
                    : "bg-white text-[#121212]/50 hover:text-[#121212]/80 hover:bg-[#E0E0E0]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </>
      )}

      {extraControls}
      </div>
    </div>
  );
}
