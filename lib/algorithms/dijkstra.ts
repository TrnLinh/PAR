import {
  Maze,
  Position,
  MouseState,
  Direction,
  Heading,
  ALL_DIRS,
  DIR_DELTA,
  DemoState,
  OPPOSITE,
} from "@/lib/maze/types";

interface DijkstraNode {
  row: number;
  col: number;
  cost: number;
  parent: DijkstraNode | null;
}

type NeighborLookup = (pos: Position) => Position[];

function nodeKey(row: number, col: number): string {
  return `${row},${col}`;
}

function turnsBetween(from: Heading, to: Direction): number {
  if (from === to) return 0;
  const dirs: Heading[] = ["north", "east", "south", "west"];
  const fi = dirs.indexOf(from);
  const ti = dirs.indexOf(to);
  const diff = Math.abs(fi - ti);
  return diff === 3 ? 1 : diff;
}

function getDirection(from: Position, to: Position): Direction {
  if (to.row < from.row) return "north";
  if (to.row > from.row) return "south";
  if (to.col > from.col) return "east";
  return "west";
}

function pathToEdges(path: Position[], maxEdges: number = path.length - 1) {
  return path
    .slice(0, Math.max(1, Math.min(path.length, maxEdges + 1)))
    .slice(0, -1)
    .map((from, index) => ({ from, to: path[index + 1] }));
}

export function getMazeNeighbors(maze: Maze, pos: Position): Position[] {
  const neighbors: Position[] = [];

  for (const dir of ALL_DIRS) {
    if (maze.cells[pos.row][pos.col].walls[dir]) continue;
    const { dr, dc } = DIR_DELTA[dir];
    const nr = pos.row + dr;
    const nc = pos.col + dc;
    if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) continue;
    neighbors.push({ row: nr, col: nc });
  }

  return neighbors;
}

function getDiscoveredNeighbors(
  maze: Maze,
  discovered: boolean[][],
  pos: Position,
): Position[] {
  if (!discovered[pos.row][pos.col]) return [];

  return getMazeNeighbors(maze, pos).filter(
    (neighbor) => discovered[neighbor.row][neighbor.col],
  );
}

function getExploreNeighbors(
  maze: Maze,
  discovered: boolean[][],
  pos: Position,
): Position[] {
  const neighbors: Position[] = [];
  const isDiscovered = discovered[pos.row][pos.col];

  for (const dir of ALL_DIRS) {
    const { dr, dc } = DIR_DELTA[dir];
    const nr = pos.row + dr;
    const nc = pos.col + dc;
    if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) continue;

    if (isDiscovered) {
      if (maze.cells[pos.row][pos.col].walls[dir]) continue;
      neighbors.push({ row: nr, col: nc });
      continue;
    }

    if (!discovered[nr][nc]) continue;
    if (maze.cells[nr][nc].walls[OPPOSITE[dir]]) continue;
    neighbors.push({ row: nr, col: nc });
  }

  return neighbors;
}

function getFrontierCells(maze: Maze, discovered: boolean[][]): Position[] {
  const frontier = new Map<string, Position>();

  for (let row = 0; row < maze.rows; row++) {
    for (let col = 0; col < maze.cols; col++) {
      if (!discovered[row][col]) continue;

      for (const neighbor of getMazeNeighbors(maze, { row, col })) {
        if (!discovered[neighbor.row][neighbor.col]) {
          frontier.set(nodeKey(neighbor.row, neighbor.col), neighbor);
        }
      }
    }
  }

  return [...frontier.values()];
}

function createDijkstraValues(
  rows: number,
  cols: number,
  sources: Position[],
  getNeighbors: NeighborLookup,
): number[][] {
  const values: number[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(9999),
  );
  const pq: DijkstraNode[] = [];

  for (const source of sources) {
    values[source.row][source.col] = 0;
    pq.push({ row: source.row, col: source.col, cost: 0, parent: null });
  }

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost);
    const current = pq.shift()!;
    if (current.cost > values[current.row][current.col]) continue;

    for (const neighbor of getNeighbors({
      row: current.row,
      col: current.col,
    })) {
      const nr = neighbor.row;
      const nc = neighbor.col;
      const nextCost = current.cost + 1;
      if (nextCost < values[nr][nc]) {
        values[nr][nc] = nextCost;
        pq.push({ row: nr, col: nc, cost: nextCost, parent: null });
      }
    }
  }

  return values;
}

function reconstructPath(node: DijkstraNode): Position[] {
  const path: Position[] = [];
  let current: DijkstraNode | null = node;

  while (current) {
    path.unshift({ row: current.row, col: current.col });
    current = current.parent;
  }

  return path;
}

export function dijkstraShortestPath(
  start: Position,
  goals: Position[],
  getNeighbors: NeighborLookup,
): { path: Position[]; cost: number; nodesProcessed: number } {
  const pq: DijkstraNode[] = [
    { row: start.row, col: start.col, cost: 0, parent: null },
  ];
  const bestCost = new Map<string, number>();
  let nodesProcessed = 0;

  const isGoal = (row: number, col: number) =>
    goals.some((goal) => goal.row === row && goal.col === col);

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost);
    const current = pq.shift()!;
    const key = nodeKey(current.row, current.col);

    if (bestCost.has(key) && bestCost.get(key)! <= current.cost) continue;
    bestCost.set(key, current.cost);
    nodesProcessed++;

    if (isGoal(current.row, current.col)) {
      return {
        path: reconstructPath(current),
        cost: current.cost,
        nodesProcessed,
      };
    }

    for (const neighbor of getNeighbors({
      row: current.row,
      col: current.col,
    })) {
      const nr = neighbor.row;
      const nc = neighbor.col;
      const nextCost = current.cost + 1;
      const nextKey = nodeKey(nr, nc);
      if (!bestCost.has(nextKey) || nextCost < bestCost.get(nextKey)!) {
        pq.push({
          row: nr,
          col: nc,
          cost: nextCost,
          parent: current,
        });
      }
    }
  }

  return { path: [], cost: Infinity, nodesProcessed };
}

export function* dijkstraExplore(
  maze: Maze,
): Generator<DemoState, DemoState, void> {
  const { rows, cols, start, goals } = maze;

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
  const verifiedMouse: MouseState = {
    pos: { ...start },
    heading: "north",
  };

  discovered[mouse.pos.row][mouse.pos.col] = true;
  explored[mouse.pos.row][mouse.pos.col] = true;

  const discoveredNeighbors = (pos: Position) =>
    getDiscoveredNeighbors(maze, discovered, pos);
  const exploreNeighbors = (pos: Position) =>
    getExploreNeighbors(maze, discovered, pos);
  const optimalPath = dijkstraShortestPath(start, goals, (pos) =>
    getMazeNeighbors(maze, pos),
  ).path;

  const planExploreStep = () => {
    const frontierCells = getFrontierCells(maze, discovered);
    const frontierValues = createDijkstraValues(
      rows,
      cols,
      frontierCells,
      exploreNeighbors,
    );

    if (frontierCells.length === 0) {
      return {
        plan: dijkstraShortestPath(mouse.pos, goals, discoveredNeighbors),
        frontierCells,
        values: createDijkstraValues(rows, cols, goals, discoveredNeighbors),
        mappingComplete: true,
      };
    }

    const frontierPlan = dijkstraShortestPath(
      mouse.pos,
      frontierCells,
      exploreNeighbors,
    );

    return {
      plan: frontierPlan,
      frontierCells,
      values: frontierValues,
      mappingComplete: false,
    };
  };

  let planningState = planExploreStep();
  let floodValues = planningState.values;
  let currentPlan = planningState.plan;
  let frontierCells = planningState.frontierCells;
  let mappingComplete = planningState.mappingComplete;

  let steps = 0;
  let turns = 0;
  let verifiedSteps = 0;
  let verifiedTurns = 0;
  let cellsExplored = 1;
  let graphNodesProcessed = planningState.plan.nodesProcessed;
  const explorePath: Position[] = [{ ...mouse.pos }];
  const verifiedPath: Position[] = [{ ...verifiedMouse.pos }];
  let phase: "mapping" | "verified_run" = "mapping";
  let verifiedPlan: Position[] = [];

  const makeState = (mode: DemoState["mode"]): DemoState => ({
    maze,
    discoveredWalls: discovered.map((row) => [...row]),
    floodValues: floodValues.map((row) => [...row]),
    explored: explored.map((row) => [...row]),
    path: [...(phase === "mapping" ? explorePath : verifiedPath)],
    optimalPath:
      mode === "done" && phase === "mapping" ? [...optimalPath] : [],
    frontier: frontierCells,
    graphEdges:
      phase === "mapping"
        ? pathToEdges(currentPlan.path, 4)
        : pathToEdges(verifiedPlan.slice(verifiedSteps), 4),
    mouse:
      phase === "mapping"
        ? { pos: { ...mouse.pos }, heading: mouse.heading }
        : { pos: { ...verifiedMouse.pos }, heading: verifiedMouse.heading },
    mode,
    steps: phase === "mapping" ? steps : verifiedSteps,
    cellsExplored,
    turns: phase === "mapping" ? turns : verifiedTurns,
    finalRunCost: phase === "mapping" ? steps : verifiedSteps,
    graphNodesProcessed,
    statusText:
      mode === "exploring"
        ? phase === "mapping"
          ? "Unknown maze: map every frontier first, then verify the shortest path"
          : "Maze mapped: follow the guaranteed shortest path from the start"
        : phase === "mapping"
          ? `Maze mapped after ${steps} exploration steps`
          : `Verified shortest path completed in ${verifiedSteps} steps`,
  });

  yield makeState("exploring");

  while (!mappingComplete) {
    if (currentPlan.path.length < 2) break;

    const next = currentPlan.path[1];
    const dir = getDirection(mouse.pos, next);
    const turnCount = turnsBetween(mouse.heading, dir);
    if (turnCount > 0) turns += turnCount;

    mouse.heading = dir;
    mouse.pos = { ...next };
    steps++;

    if (!explored[mouse.pos.row][mouse.pos.col]) {
      cellsExplored++;
      explored[mouse.pos.row][mouse.pos.col] = true;
    }

    discovered[mouse.pos.row][mouse.pos.col] = true;
    explorePath.push({ ...mouse.pos });

    planningState = planExploreStep();
    floodValues = planningState.values;
    currentPlan = planningState.plan;
    frontierCells = planningState.frontierCells;
    mappingComplete = planningState.mappingComplete;
    graphNodesProcessed += planningState.plan.nodesProcessed;

    if (!mappingComplete) {
      yield makeState("exploring");
    }

    if (steps > rows * cols * 8) break;
  }

  if (mappingComplete) {
    phase = "verified_run";
    const verifiedResult = dijkstraShortestPath(start, goals, discoveredNeighbors);
    verifiedPlan = verifiedResult.path;
    graphNodesProcessed += verifiedResult.nodesProcessed;
    floodValues = createDijkstraValues(rows, cols, goals, discoveredNeighbors);
    frontierCells = [];

    yield makeState("exploring");

    for (let i = 1; i < verifiedPlan.length; i++) {
      const next = verifiedPlan[i];
      const dir = getDirection(verifiedMouse.pos, next);
      const turnCount = turnsBetween(verifiedMouse.heading, dir);
      if (turnCount > 0) verifiedTurns += turnCount;

      verifiedMouse.heading = dir;
      verifiedMouse.pos = { ...next };
      verifiedSteps++;
      verifiedPath.push({ ...next });

      yield makeState("exploring");
    }
  }

  return makeState("done");
}

export function* dijkstraFastRun(
  maze: Maze,
): Generator<DemoState, DemoState, void> {
  const { rows, cols, start, goals } = maze;

  const discovered: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(true),
  );
  const explored: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(true),
  );
  const knownNeighbors = (pos: Position) => getMazeNeighbors(maze, pos);

  const floodValues = createDijkstraValues(rows, cols, goals, knownNeighbors);
  const result = dijkstraShortestPath(start, goals, knownNeighbors);

  const mouse: MouseState = {
    pos: { ...start },
    heading: "north",
  };

  const builtPath: Position[] = [{ ...mouse.pos }];
  let steps = 0;
  let turns = 0;

  const makeState = (mode: DemoState["mode"]): DemoState => ({
    maze,
    discoveredWalls: discovered,
    floodValues,
    explored,
    path: [...builtPath],
    optimalPath: [],
    frontier: result.path.length > steps + 1 ? [result.path[steps + 1]] : [],
    graphEdges: pathToEdges(result.path.slice(steps), 4),
    mouse: { pos: { ...mouse.pos }, heading: mouse.heading },
    mode,
    steps,
    cellsExplored: rows * cols,
    turns,
    finalRunCost: Number.isFinite(result.cost) ? result.cost : 0,
    graphNodesProcessed: result.nodesProcessed,
    statusText:
      mode === "fast_run"
        ? "Known maze: run Dijkstra once, then follow the shortest path"
        : `Fast run completed in ${steps} steps`,
  });

  yield makeState("fast_run");

  for (let i = 1; i < result.path.length; i++) {
    const next = result.path[i];
    const dir = getDirection(mouse.pos, next);
    const turnCount = turnsBetween(mouse.heading, dir);
    if (turnCount > 0) turns += turnCount;

    mouse.heading = dir;
    mouse.pos = { ...next };
    steps++;
    builtPath.push({ ...next });

    yield makeState("fast_run");
  }

  return makeState("done");
}
