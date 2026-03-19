"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { DemoState, GridSize, Difficulty } from "@/lib/maze/types";
import { generateMaze } from "@/lib/maze/generator";

type SpeedMultiplier = 1 | 2 | 4 | 8 | 16;

interface UseAlgorithmRunnerOptions {
  createExploreGenerator: (
    maze: ReturnType<typeof generateMaze>,
  ) => Generator<DemoState, DemoState, void>;
  createFastRunGenerator: (
    maze: ReturnType<typeof generateMaze>,
  ) => Generator<DemoState, DemoState, void>;
  initialSize?: GridSize;
  initialDifficulty?: Difficulty;
}

export function useAlgorithmRunner(options: UseAlgorithmRunnerOptions) {
  const {
    createExploreGenerator,
    createFastRunGenerator,
    initialSize = 9,
    initialDifficulty = "medium",
  } = options;

  const [gridSize, setGridSize] = useState<GridSize>(initialSize);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [maze, setMaze] = useState(() =>
    generateMaze(initialSize, initialDifficulty),
  );
  const [state, setState] = useState<DemoState | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SpeedMultiplier>(1);
  const [mode, setMode] = useState<"explore" | "fast_run">("explore");

  const generatorRef = useRef<Generator<DemoState, DemoState, void> | null>(
    null,
  );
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

  const finishRun = useCallback((finalState: DemoState) => {
    generatorRef.current = null;
    timerRef.current = null;
    setState(finalState);
    setIsPlaying(false);
  }, []);

  const step = useCallback(() => {
    if (!generatorRef.current) {
      generatorRef.current =
        mode === "explore"
          ? createExploreGenerator(maze)
          : createFastRunGenerator(maze);
    }
    const result = generatorRef.current.next();
    if (result.done) {
      finishRun(result.value);
      return;
    }
    setState(result.value);
  }, [createExploreGenerator, createFastRunGenerator, finishRun, maze, mode]);

  const tick = useCallback(() => {
    if (!isPlayingRef.current || !generatorRef.current) return;
    const stepsPerTick = speedRef.current;
    for (let i = 0; i < stepsPerTick; i++) {
      const result = generatorRef.current.next();
      if (result.done) {
        finishRun(result.value);
        return;
      }
      setState(result.value);
    }
    timerRef.current = setTimeout(tick, 50);
  }, [finishRun]);

  const play = useCallback(() => {
    clearTimer();
    if (!generatorRef.current) {
      const gen =
        mode === "explore"
          ? createExploreGenerator(maze)
          : createFastRunGenerator(maze);
      generatorRef.current = gen;
    }
    setIsPlaying(true);
    timerRef.current = setTimeout(tick, 50);
  }, [
    clearTimer,
    maze,
    mode,
    createExploreGenerator,
    createFastRunGenerator,
    tick,
  ]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
    generatorRef.current = null;
    setState(null);
  }, [clearTimer]);

  const randomize = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
    generatorRef.current = null;
    const newMaze = generateMaze(gridSize, difficulty);
    setMaze(newMaze);
    setState(null);
  }, [gridSize, difficulty, clearTimer]);

  const changeSize = useCallback(
    (size: GridSize) => {
      setGridSize(size);
      setIsPlaying(false);
      clearTimer();
      generatorRef.current = null;
      const newMaze = generateMaze(size, difficulty);
      setMaze(newMaze);
      setState(null);
    },
    [difficulty, clearTimer],
  );

  const changeDifficulty = useCallback(
    (diff: Difficulty) => {
      setDifficulty(diff);
      setIsPlaying(false);
      clearTimer();
      generatorRef.current = null;
      const newMaze = generateMaze(gridSize, diff);
      setMaze(newMaze);
      setState(null);
    },
    [gridSize, clearTimer],
  );

  const switchMode = useCallback(
    (newMode: "explore" | "fast_run") => {
      setMode(newMode);
      setIsPlaying(false);
      clearTimer();
      generatorRef.current = null;
      setState(null);
    },
    [clearTimer],
  );

  const cycleSpeed = useCallback(() => {
    setSpeed((s) => {
      const speeds: SpeedMultiplier[] = [1, 2, 4, 8, 16];
      const idx = speeds.indexOf(s);
      return speeds[(idx + 1) % speeds.length];
    });
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return {
    maze,
    state,
    isPlaying,
    speed,
    mode,
    gridSize,
    difficulty,
    play,
    pause,
    step,
    reset,
    randomize,
    changeSize,
    changeDifficulty,
    switchMode,
    cycleSpeed,
    setSpeed,
  };
}
