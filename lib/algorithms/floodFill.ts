import {
  Maze,
  Position,
  MouseState,
  Direction,
  ALL_DIRS,
  DIR_DELTA,
  Heading,
  DemoState,
  OPPOSITE,
} from "@/lib/maze/types";
import { dijkstraShortestPath, getMazeNeighbors } from "./dijkstra";

function turnsBetween(from: Heading, to: Direction): number {
  if (from === to) return 0;
  const dirs: Heading[] = ["north", "east", "south", "west"];
  const fi = dirs.indexOf(from);
  const ti = dirs.indexOf(to);
  const diff = Math.abs(fi - ti);
  return diff === 3 ? 1 : diff;
}

function getReachableNeighbors(
  maze: Maze,
  pos: Position,
  isWall: (row: number, col: number, dir: Direction) => boolean,
): Position[] {
  const neighbors: Position[] = [];
  for (const dir of ALL_DIRS) {
    if (isWall(pos.row, pos.col, dir)) continue;
    const { dr, dc } = DIR_DELTA[dir];
    const row = pos.row + dr;
    const col = pos.col + dc;
    if (row < 0 || row >= maze.rows || col < 0 || col >= maze.cols) continue;
    neighbors.push({ row, col });
  }
  return neighbors;
}

export function createFloodValues(
  rows: number,
  cols: number,
  goals: Position[],
  knownWalls: (row: number, col: number, dir: Direction) => boolean,
): number[][] {
  const values: number[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(9999),
  );

  const queue: Position[] = [];
  for (const g of goals) {
    values[g.row][g.col] = 0;
    queue.push(g);
  }

  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    const curVal = values[cur.row][cur.col];

    for (const dir of ALL_DIRS) {
      if (knownWalls(cur.row, cur.col, dir)) continue;
      const { dr, dc } = DIR_DELTA[dir];
      const nr = cur.row + dr;
      const nc = cur.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (values[nr][nc] > curVal + 1) {
        values[nr][nc] = curVal + 1;
        queue.push({ row: nr, col: nc });
      }
    }
  }

  return values;
}

function discoverWallsAt(
  maze: Maze,
  pos: Position,
  discoveredWalls: boolean[][],
) {
  discoveredWalls[pos.row][pos.col] = true;
}

function getKnownWall(
  maze: Maze,
  discovered: boolean[][],
  row: number,
  col: number,
  dir: Direction,
): boolean {
  if (row < 0 || row >= maze.rows || col < 0 || col >= maze.cols) return true;
  if (discovered[row][col]) {
    return maze.cells[row][col].walls[dir];
  }

  const { dr, dc } = DIR_DELTA[dir];
  const nr = row + dr;
  const nc = col + dc;
  if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) return true;

  if (discovered[nr][nc]) {
    return maze.cells[nr][nc].walls[OPPOSITE[dir]];
  }

  return false;
}

export function* floodFillExplore(
  maze: Maze,
): Generator<DemoState, DemoState, void> {
  const { rows, cols, start, goals } = maze;
  const optimalPath = dijkstraShortestPath(start, goals, (pos) =>
    getMazeNeighbors(maze, pos),
  ).path;

  const discovered: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(false),
  );
  const explored: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(false),
  );

  const mouse: MouseState = {
    pos: { ...start },
    heading: "north",
  };

  discoverWallsAt(maze, mouse.pos, discovered);
  explored[mouse.pos.row][mouse.pos.col] = true;

  let floodValues = createFloodValues(rows, cols, goals, (r, c, d) =>
    getKnownWall(maze, discovered, r, c, d),
  );

  let steps = 0;
  let turns = 0;
  let cellsExplored = 1;
  const path: Position[] = [{ ...mouse.pos }];

  const makeState = (mode: DemoState["mode"]): DemoState => ({
    maze,
    discoveredWalls: discovered.map((r) => [...r]),
    floodValues: floodValues.map((r) => [...r]),
    explored: explored.map((r) => [...r]),
    path: [...path],
    optimalPath: mode === "done" ? [...optimalPath] : [],
    frontier: getReachableNeighbors(maze, mouse.pos, (r, c, d) =>
      getKnownWall(maze, discovered, r, c, d),
    ).sort(
      (a, b) =>
        floodValues[a.row][a.col] - floodValues[b.row][b.col] ||
        Math.abs(a.row - mouse.pos.row) - Math.abs(b.row - mouse.pos.row),
    ),
    mouse: { pos: { ...mouse.pos }, heading: mouse.heading },
    mode,
    steps,
    cellsExplored,
    turns,
    finalRunCost: steps,
    statusText:
      mode === "exploring"
        ? `Unknown maze: re-flood from the goal and follow the lowest-value neighbor`
        : `Goal reached after ${steps} steps`,
  });

  yield makeState("exploring");

  const isGoal = (p: Position) =>
    goals.some((g) => g.row === p.row && g.col === p.col);

  while (!isGoal(mouse.pos)) {
    let bestDir: Direction | null = null;
    let bestVal = 9999;

    for (const dir of ALL_DIRS) {
      if (getKnownWall(maze, discovered, mouse.pos.row, mouse.pos.col, dir))
        continue;
      const { dr, dc } = DIR_DELTA[dir];
      const nr = mouse.pos.row + dr;
      const nc = mouse.pos.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const val = floodValues[nr][nc];
      if (val < bestVal) {
        bestVal = val;
        bestDir = dir;
      }
    }

    if (!bestDir) break;

    const t = turnsBetween(mouse.heading, bestDir);
    if (t > 0) turns += t;

    mouse.heading = bestDir as Heading;
    const { dr, dc } = DIR_DELTA[bestDir];
    mouse.pos = {
      row: mouse.pos.row + dr,
      col: mouse.pos.col + dc,
    };
    steps++;

    if (!explored[mouse.pos.row][mouse.pos.col]) {
      cellsExplored++;
      explored[mouse.pos.row][mouse.pos.col] = true;
    }

    discoverWallsAt(maze, mouse.pos, discovered);
    path.push({ ...mouse.pos });

    floodValues = createFloodValues(rows, cols, goals, (r, c, d) =>
      getKnownWall(maze, discovered, r, c, d),
    );

    yield makeState("exploring");

    if (steps > rows * cols * 8) break;
  }

  return makeState("done");
}

export function* floodFillFastRun(
  maze: Maze,
): Generator<DemoState, DemoState, void> {
  const { rows, cols, start, goals } = maze;

  const discovered: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(true),
  );
  const explored: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(true),
  );

  const floodValues = createFloodValues(
    rows,
    cols,
    goals,
    (r, c, d) => maze.cells[r][c].walls[d],
  );

  const mouse: MouseState = {
    pos: { ...start },
    heading: "north",
  };

  let steps = 0;
  let turns = 0;
  const path: Position[] = [{ ...mouse.pos }];

  const makeState = (mode: DemoState["mode"]): DemoState => ({
    maze,
    discoveredWalls: discovered,
    floodValues,
    explored,
    path: [...path],
    optimalPath: [],
    frontier: getReachableNeighbors(
      maze,
      mouse.pos,
      (r, c, d) => maze.cells[r][c].walls[d],
    ),
    mouse: { pos: { ...mouse.pos }, heading: mouse.heading },
    mode,
    steps,
    cellsExplored: rows * cols,
    turns,
    finalRunCost: steps,
    statusText:
      mode === "fast_run"
        ? "Known maze: follow the lowest-value corridor from the fixed flood map"
        : `Fast run completed in ${steps} steps`,
  });

  yield makeState("fast_run");

  const isGoal = (p: Position) =>
    goals.some((g) => g.row === p.row && g.col === p.col);

  while (!isGoal(mouse.pos)) {
    let bestDir: Direction | null = null;
    let bestVal = 9999;

    for (const dir of ALL_DIRS) {
      if (maze.cells[mouse.pos.row][mouse.pos.col].walls[dir]) continue;
      const { dr, dc } = DIR_DELTA[dir];
      const nr = mouse.pos.row + dr;
      const nc = mouse.pos.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const val = floodValues[nr][nc];
      if (val < bestVal) {
        bestVal = val;
        bestDir = dir;
      }
    }

    if (!bestDir) break;

    const t = turnsBetween(mouse.heading, bestDir);
    if (t > 0) turns += t;

    mouse.heading = bestDir as Heading;
    const { dr, dc } = DIR_DELTA[bestDir];
    mouse.pos = {
      row: mouse.pos.row + dr,
      col: mouse.pos.col + dc,
    };
    steps++;
    path.push({ ...mouse.pos });

    yield makeState("fast_run");

    if (steps > rows * cols * 4) break;
  }

  return makeState("done");
}
