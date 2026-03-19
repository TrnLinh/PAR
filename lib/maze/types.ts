export type Direction = "north" | "south" | "east" | "west";

export interface Walls {
  north: boolean;
  south: boolean;
  east: boolean;
  west: boolean;
}

export interface Cell {
  row: number;
  col: number;
  walls: Walls;
}

export interface Maze {
  rows: number;
  cols: number;
  cells: Cell[][];
  start: { row: number; col: number };
  goals: { row: number; col: number }[];
}

export interface Position {
  row: number;
  col: number;
}

export type Heading = "north" | "south" | "east" | "west";

export interface MouseState {
  pos: Position;
  heading: Heading;
}

export interface AlgorithmStep {
  type:
    | "move"
    | "discover_walls"
    | "update_values"
    | "flood"
    | "select_next"
    | "explore_node"
    | "relax_edge"
    | "path_found"
    | "fast_run_step"
    | "done";
  mouse: MouseState;
  data?: Record<string, unknown>;
}

export interface DemoState {
  maze: Maze;
  discoveredWalls: boolean[][];
  floodValues: number[][];
  explored: boolean[][];
  path: Position[];
  optimalPath: Position[];
  frontier: Position[];
  graphEdges?: { from: Position; to: Position }[];
  mouse: MouseState;
  mode: "idle" | "exploring" | "fast_run" | "done";
  steps: number;
  cellsExplored: number;
  turns: number;
  finalRunCost: number;
  graphNodesProcessed?: number;
  statusText?: string;
}

export type GridSize = 5 | 9 | 16 | 20;
export type Difficulty = "easy" | "medium" | "hard";

export const OPPOSITE: Record<Direction, Direction> = {
  north: "south",
  south: "north",
  east: "west",
  west: "east",
};

export const DIR_DELTA: Record<Direction, { dr: number; dc: number }> = {
  north: { dr: -1, dc: 0 },
  south: { dr: 1, dc: 0 },
  east: { dr: 0, dc: 1 },
  west: { dr: 0, dc: -1 },
};

export const ALL_DIRS: Direction[] = ["north", "south", "east", "west"];
