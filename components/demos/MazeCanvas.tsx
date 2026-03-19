"use client";
import { useRef, useEffect, useCallback } from "react";
import { Maze, DemoState } from "@/lib/maze/types";
import {
  renderMaze,
  RenderOptions,
  RenderState,
} from "@/lib/renderer/mazeRenderer";

interface MazeCanvasProps {
  maze: Maze;
  state: DemoState | null;
  options?: RenderOptions;
  className?: string;
  width?: number;
  height?: number;
}

export default function MazeCanvas({
  maze,
  state,
  options = {},
  className = "",
  width,
  height,
}: MazeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const renderState: RenderState = state
      ? {
          discoveredWalls: state.discoveredWalls,
          floodValues: state.floodValues,
          explored: state.explored,
          path: state.path,
          optimalPath: state.optimalPath,
          frontier: state.frontier,
          graphEdges: state.graphEdges,
          mouse: state.mouse,
          mode: state.mode,
        }
      : {
          discoveredWalls: Array.from({ length: maze.rows }, () =>
            Array(maze.cols).fill(false),
          ),
          floodValues: Array.from({ length: maze.rows }, () =>
            Array(maze.cols).fill(9999),
          ),
          explored: Array.from({ length: maze.rows }, () =>
            Array(maze.cols).fill(false),
          ),
          path: [],
          optimalPath: [],
          frontier: [],
          mouse: { pos: { ...maze.start }, heading: "north" as const },
          mode: "idle",
        };

    const mergedOptions: RenderOptions = {
      showFloodValues: false,
      showDiscoveredWalls: !!state,
      showFinalPath: true,
      showOptimalPath: true,
      showExplored: true,
      showFrontier: false,
      accentColor: "#1040C0",
      accentDim: "#1040C044",
      mouseColor: "#1040C0",
      pathColor: "#1040C0",
      optimalPathColor: "#198754",
      ...options,
    };

    renderMaze(ctx, canvas, maze, renderState, mergedOptions);
  }, [maze, state, options]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeObserver = new ResizeObserver(() => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = width || rect.width;
      const h = height || rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      draw();
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, [draw, width, height]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-none border-4 border-[#121212] bg-[#F0F0F0] shadow-[8px_8px_0px_0px_#121212] ${className}`}
      style={{ width: width || "100%", height: height || "100%" }}
    >
      <canvas ref={canvasRef} className='absolute inset-0' />
    </div>
  );
}
