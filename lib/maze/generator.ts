import {
  Maze,
  Cell,
  Direction,
  ALL_DIRS,
  DIR_DELTA,
  OPPOSITE,
  Difficulty,
  GridSize,
} from "./types";

type Position = { row: number; col: number };

interface Neighbor extends Position {
  dir: Direction;
}

interface ActiveCell extends Position {
  heading: Direction | null;
}

interface GenerationProfile {
  selectionWeight: number;
  newestWeight: number;
  randomWeight: number;
  oldestWeight: number;
  straightBias: number;
  edgeBias: number;
  centerEntranceTarget: number;
  centerStemLength: number;
  perimeterCoverage: number;
  strategicLoopTarget: number;
}

interface CenterGateway {
  goal: Position;
  outer: Position;
  outwardDir: Direction;
}

interface MazeCandidate {
  cells: Cell[][];
  perimeterRouteLength: number;
  targetedLoops: number;
  targetedLoopQuality: number;
}

function createCell(row: number, col: number): Cell {
  return {
    row,
    col,
    walls: { north: true, south: true, east: true, west: true },
  };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickWeighted<T>(items: Array<{ value: T; weight: number }>): T {
  const totalWeight = items.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  if (totalWeight <= 0) return items[0].value;

  let threshold = Math.random() * totalWeight;
  for (const item of items) {
    threshold -= Math.max(0, item.weight);
    if (threshold <= 0) return item.value;
  }

  return items[items.length - 1].value;
}

function isInBounds(row: number, col: number, rows: number, cols: number): boolean {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}

function isOuterCell(row: number, col: number, rows: number, cols: number): boolean {
  return row === 0 || row === rows - 1 || col === 0 || col === cols - 1;
}

function getGoalCells(rows: number, cols: number): Position[] {
  const goals: Position[] = [];
  const midR = Math.floor(rows / 2);
  const midC = Math.floor(cols / 2);
  goals.push({ row: midR, col: midC });
  if (rows % 2 === 0) goals.push({ row: midR - 1, col: midC });
  if (cols % 2 === 0) goals.push({ row: midR, col: midC - 1 });
  if (rows % 2 === 0 && cols % 2 === 0)
    goals.push({ row: midR - 1, col: midC - 1 });
  return goals;
}

function openPassageBetween(
  cells: Cell[][],
  a: Position,
  b: Position
) {
  const dr = b.row - a.row;
  const dc = b.col - a.col;

  let dir: Direction | null = null;
  if (dr === -1 && dc === 0) dir = "north";
  else if (dr === 1 && dc === 0) dir = "south";
  else if (dr === 0 && dc === 1) dir = "east";
  else if (dr === 0 && dc === -1) dir = "west";

  if (!dir) return;

  cells[a.row][a.col].walls[dir] = false;
  cells[b.row][b.col].walls[OPPOSITE[dir]] = false;
}

function closePassageBetween(
  cells: Cell[][],
  a: Position,
  b: Position,
) {
  const dr = b.row - a.row;
  const dc = b.col - a.col;

  let dir: Direction | null = null;
  if (dr === -1 && dc === 0) dir = "north";
  else if (dr === 1 && dc === 0) dir = "south";
  else if (dr === 0 && dc === 1) dir = "east";
  else if (dr === 0 && dc === -1) dir = "west";

  if (!dir) return;

  cells[a.row][a.col].walls[dir] = true;
  cells[b.row][b.col].walls[OPPOSITE[dir]] = true;
}

function ensureGoalAreaOpen(
  cells: Cell[][],
  goals: Position[]
) {
  for (let i = 0; i < goals.length; i++) {
    for (let j = i + 1; j < goals.length; j++) {
      const a = goals[i];
      const b = goals[j];
      const manhattan = Math.abs(a.row - b.row) + Math.abs(a.col - b.col);

      if (manhattan === 1) {
        openPassageBetween(cells, a, b);
      }
    }
  }
}

function getProfilePool(difficulty: Difficulty): GenerationProfile[] {
  if (difficulty === "easy") {
    return [
      {
        selectionWeight: 1.1,
        newestWeight: 0.4,
        randomWeight: 0.5,
        oldestWeight: 0.1,
        straightBias: 0.5,
        edgeBias: 0.2,
        centerEntranceTarget: 3,
        centerStemLength: 2,
        perimeterCoverage: 0.62,
        strategicLoopTarget: 3,
      },
      {
        selectionWeight: 0.9,
        newestWeight: 0.55,
        randomWeight: 0.3,
        oldestWeight: 0.15,
        straightBias: 1.3,
        edgeBias: 0.5,
        centerEntranceTarget: 3,
        centerStemLength: 2,
        perimeterCoverage: 0.68,
        strategicLoopTarget: 2,
      },
    ];
  }

  if (difficulty === "hard") {
    return [
      {
        selectionWeight: 1,
        newestWeight: 0.78,
        randomWeight: 0.16,
        oldestWeight: 0.06,
        straightBias: 2.3,
        edgeBias: 0.7,
        centerEntranceTarget: 2,
        centerStemLength: 3,
        perimeterCoverage: 0.78,
        strategicLoopTarget: 1,
      },
      {
        selectionWeight: 0.7,
        newestWeight: 0.6,
        randomWeight: 0.3,
        oldestWeight: 0.1,
        straightBias: 1.4,
        edgeBias: 0.3,
        centerEntranceTarget: 2,
        centerStemLength: 2,
        perimeterCoverage: 0.74,
        strategicLoopTarget: 1,
      },
    ];
  }

  return [
    {
      selectionWeight: 1,
      newestWeight: 0.65,
      randomWeight: 0.25,
      oldestWeight: 0.1,
      straightBias: 1.7,
      edgeBias: 0.5,
      centerEntranceTarget: 2,
      centerStemLength: 2,
      perimeterCoverage: 0.72,
      strategicLoopTarget: 2,
    },
    {
      selectionWeight: 1,
      newestWeight: 0.4,
      randomWeight: 0.45,
      oldestWeight: 0.15,
      straightBias: 0.7,
      edgeBias: 0.2,
      centerEntranceTarget: 3,
      centerStemLength: 2,
      perimeterCoverage: 0.66,
      strategicLoopTarget: 2,
    },
    {
      selectionWeight: 0.85,
      newestWeight: 0.52,
      randomWeight: 0.18,
      oldestWeight: 0.3,
      straightBias: 1.2,
      edgeBias: 0.6,
      centerEntranceTarget: 2,
      centerStemLength: 3,
      perimeterCoverage: 0.76,
      strategicLoopTarget: 2,
    },
  ];
}

function sampleProfile(difficulty: Difficulty): GenerationProfile {
  return pickWeighted(
    getProfilePool(difficulty).map((profile) => ({
      value: profile,
      weight: profile.selectionWeight,
    })),
  );
}

function chooseActiveIndex(active: ActiveCell[], profile: GenerationProfile): number {
  const mode = pickWeighted([
    { value: "newest" as const, weight: profile.newestWeight },
    { value: "random" as const, weight: profile.randomWeight },
    { value: "oldest" as const, weight: profile.oldestWeight },
  ]);

  if (mode === "newest") return active.length - 1;
  if (mode === "oldest") return 0;
  return Math.floor(Math.random() * active.length);
}

function getUnvisitedNeighbors(
  cell: Position,
  visited: boolean[][],
  rows: number,
  cols: number,
): Neighbor[] {
  const neighbors: Neighbor[] = [];

  for (const dir of ALL_DIRS) {
    const { dr, dc } = DIR_DELTA[dir];
    const nr = cell.row + dr;
    const nc = cell.col + dc;
    if (isInBounds(nr, nc, rows, cols) && !visited[nr][nc]) {
      neighbors.push({ dir, row: nr, col: nc });
    }
  }

  return neighbors;
}

function chooseNeighbor(
  current: ActiveCell,
  neighbors: Neighbor[],
  profile: GenerationProfile,
  rows: number,
  cols: number,
): Neighbor {
  return pickWeighted(
    neighbors.map((neighbor) => {
      let weight = 1;
      if (current.heading && current.heading === neighbor.dir) {
        weight += profile.straightBias;
      }
      if (isOuterCell(neighbor.row, neighbor.col, rows, cols)) {
        weight += profile.edgeBias;
      }
      return { value: neighbor, weight };
    }),
  );
}

function countClosedWalls(cell: Cell): number {
  return ALL_DIRS.filter((dir) => cell.walls[dir]).length;
}

function countOpenEdges(cells: Cell[][], rows: number, cols: number): number {
  let edges = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!cells[r][c].walls.east && c + 1 < cols) edges++;
      if (!cells[r][c].walls.south && r + 1 < rows) edges++;
    }
  }

  return edges;
}

function buildGoalSet(goals: Position[]): Set<string> {
  return new Set(goals.map((goal) => `${goal.row},${goal.col}`));
}

function positionKey(pos: Position): string {
  return `${pos.row},${pos.col}`;
}

function manhattanDistance(a: Position, b: Position): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

function minDistanceToGoals(pos: Position, goals: Position[]): number {
  let best = Number.POSITIVE_INFINITY;
  for (const goal of goals) {
    best = Math.min(best, manhattanDistance(pos, goal));
  }
  return best;
}

function hasOpenPassageBetween(cells: Cell[][], a: Position, b: Position): boolean {
  const dr = b.row - a.row;
  const dc = b.col - a.col;

  let dir: Direction | null = null;
  if (dr === -1 && dc === 0) dir = "north";
  else if (dr === 1 && dc === 0) dir = "south";
  else if (dr === 0 && dc === 1) dir = "east";
  else if (dr === 0 && dc === -1) dir = "west";

  if (!dir) return false;
  return !cells[a.row][a.col].walls[dir] && !cells[b.row][b.col].walls[OPPOSITE[dir]];
}

function getOpenNeighbors(
  cells: Cell[][],
  pos: Position,
  rows: number,
  cols: number,
  blocked: Set<string> = new Set(),
): Position[] {
  const neighbors: Position[] = [];

  for (const dir of ALL_DIRS) {
    if (cells[pos.row][pos.col].walls[dir]) continue;
    const { dr, dc } = DIR_DELTA[dir];
    const nr = pos.row + dr;
    const nc = pos.col + dc;
    const next = { row: nr, col: nc };
    if (!isInBounds(nr, nc, rows, cols) || blocked.has(positionKey(next))) continue;
    neighbors.push(next);
  }

  return neighbors;
}

function buildDistanceMap(
  cells: Cell[][],
  rows: number,
  cols: number,
  starts: Position[],
  blocked: Set<string> = new Set(),
): number[][] {
  const distances = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const queue: Position[] = [];

  for (const start of starts) {
    if (!isInBounds(start.row, start.col, rows, cols)) continue;
    if (blocked.has(positionKey(start))) continue;
    if (distances[start.row][start.col] !== -1) continue;
    distances[start.row][start.col] = 0;
    queue.push(start);
  }

  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    const currentDistance = distances[current.row][current.col];

    for (const next of getOpenNeighbors(cells, current, rows, cols, blocked)) {
      if (distances[next.row][next.col] !== -1) continue;
      distances[next.row][next.col] = currentDistance + 1;
      queue.push(next);
    }
  }

  return distances;
}

function shortestPathLength(
  cells: Cell[][],
  rows: number,
  cols: number,
  start: Position,
  goals: Position[],
): number {
  const distances = buildDistanceMap(cells, rows, cols, [start]);
  let best = Number.POSITIVE_INFINITY;

  for (const goal of goals) {
    const distance = distances[goal.row][goal.col];
    if (distance >= 0) {
      best = Math.min(best, distance);
    }
  }

  return Number.isFinite(best) ? best : 0;
}

function getGoalEntranceCandidates(
  goals: Position[],
  rows: number,
  cols: number,
): CenterGateway[] {
  const goalSet = buildGoalSet(goals);
  const candidates: CenterGateway[] = [];

  for (const goal of goals) {
    for (const dir of ALL_DIRS) {
      const { dr, dc } = DIR_DELTA[dir];
      const outer = { row: goal.row + dr, col: goal.col + dc };
      if (!isInBounds(outer.row, outer.col, rows, cols)) continue;
      if (goalSet.has(positionKey(outer))) continue;
      candidates.push({ goal, outer, outwardDir: dir });
    }
  }

  return candidates;
}

function getGoalEntrances(
  cells: Cell[][],
  goals: Position[],
  rows: number,
  cols: number,
): CenterGateway[] {
  return getGoalEntranceCandidates(goals, rows, cols).filter((candidate) =>
    hasOpenPassageBetween(cells, candidate.goal, candidate.outer),
  );
}

function countReachableCells(
  cells: Cell[][],
  rows: number,
  cols: number,
  start: Position,
): number {
  const distances = buildDistanceMap(cells, rows, cols, [start]);
  let reachable = 0;

  for (const row of distances) {
    for (const distance of row) {
      if (distance >= 0) reachable++;
    }
  }

  return reachable;
}

function isMazeFullyConnected(
  cells: Cell[][],
  rows: number,
  cols: number,
  start: Position,
): boolean {
  return countReachableCells(cells, rows, cols, start) === rows * cols;
}

function countGoalEntrances(
  cells: Cell[][],
  goals: Position[],
  rows: number,
  cols: number,
): number {
  return getGoalEntrances(cells, goals, rows, cols).length;
}

function chooseDistinctGateways(
  candidates: CenterGateway[],
  targetEntrances: number,
): CenterGateway[] {
  if (candidates.length === 0 || targetEntrances <= 0) return [];

  const remaining = shuffle(candidates);
  const selected: CenterGateway[] = [remaining.shift()!];
  const targetCount = Math.min(targetEntrances, candidates.length);

  while (selected.length < targetCount && remaining.length > 0) {
    let bestIndex = 0;
    let bestScore = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < remaining.length; i++) {
      const candidate = remaining[i];
      const minSpacing = Math.min(
        ...selected.map((existing) =>
          manhattanDistance(existing.outer, candidate.outer),
        ),
      );
      const dirBonus = selected.some(
        (existing) => existing.outwardDir === candidate.outwardDir,
      )
        ? 0
        : 2;
      const score = minSpacing * 4 + dirBonus + Math.random();
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    selected.push(remaining.splice(bestIndex, 1)[0]);
  }

  return selected;
}

function carveCenterApproaches(
  cells: Cell[][],
  goals: Position[],
  rows: number,
  cols: number,
  targetEntrances: number,
  stemLength: number,
): CenterGateway[] {
  const goalSet = buildGoalSet(goals);
  const chosenGateways = chooseDistinctGateways(
    getGoalEntranceCandidates(goals, rows, cols),
    targetEntrances,
  );
  const reservedCells = new Set(chosenGateways.map((gateway) => positionKey(gateway.outer)));

  for (const gateway of chosenGateways) {
    openPassageBetween(cells, gateway.goal, gateway.outer);

    let current = gateway.outer;
    let currentDir = gateway.outwardDir;
    for (let step = 0; step < stemLength; step++) {
      const currentDistance = minDistanceToGoals(current, goals);
      const options = ALL_DIRS.flatMap((dir) => {
        const { dr, dc } = DIR_DELTA[dir];
        const next = { row: current.row + dr, col: current.col + dc };
        if (!isInBounds(next.row, next.col, rows, cols)) return [];
        if (goalSet.has(positionKey(next))) return [];
        if (reservedCells.has(positionKey(next))) return [];

        const nextDistance = minDistanceToGoals(next, goals);
        if (nextDistance < currentDistance) return [];

        let weight = dir === currentDir ? 4 : 1;
        weight += nextDistance;
        if (cells[current.row][current.col].walls[dir]) {
          weight += 1.5;
        }
        if (isOuterCell(next.row, next.col, rows, cols)) {
          weight -= 0.6;
        }

        return [{ value: { dir, next }, weight }];
      });

      if (options.length === 0) break;

      const choice = pickWeighted(options);
      openPassageBetween(cells, current, choice.next);
      reservedCells.add(positionKey(choice.next));
      current = choice.next;
      currentDir = choice.dir;
    }
  }

  return chosenGateways;
}

function trimCenterEntrancesSafely(
  cells: Cell[][],
  goals: Position[],
  rows: number,
  cols: number,
  start: Position,
  targetEntrances: number,
) {
  const currentEntrances = getGoalEntrances(cells, goals, rows, cols);
  if (currentEntrances.length <= targetEntrances) return;

  const keepKeys = new Set(
    chooseDistinctGateways(currentEntrances, targetEntrances).map((gateway) =>
      `${positionKey(gateway.goal)}|${positionKey(gateway.outer)}`,
    ),
  );

  const removableEntrances = shuffle(
    currentEntrances.filter(
      (gateway) =>
        !keepKeys.has(`${positionKey(gateway.goal)}|${positionKey(gateway.outer)}`),
    ),
  );

  for (const gateway of removableEntrances) {
    closePassageBetween(cells, gateway.goal, gateway.outer);
    if (!isMazeFullyConnected(cells, rows, cols, start)) {
      openPassageBetween(cells, gateway.goal, gateway.outer);
    }
  }
}

function getPerimeterPath(rows: number, cols: number): Position[] {
  const path: Position[] = [];

  for (let row = rows - 1; row >= 0; row--) {
    path.push({ row, col: 0 });
  }
  for (let col = 1; col < cols; col++) {
    path.push({ row: 0, col });
  }
  for (let row = 1; row < rows; row++) {
    path.push({ row, col: cols - 1 });
  }
  for (let col = cols - 2; col > 0; col--) {
    path.push({ row: rows - 1, col });
  }

  return path;
}

function carveOuterRoute(
  cells: Cell[][],
  perimeterPath: Position[],
  coverage: number,
): number {
  const maxSegments = Math.max(0, perimeterPath.length - 1);
  const targetSegments = Math.max(
    1,
    Math.min(maxSegments, Math.floor(maxSegments * coverage)),
  );

  for (let i = 0; i < targetSegments; i++) {
    openPassageBetween(cells, perimeterPath[i], perimeterPath[i + 1]);
  }

  return targetSegments;
}

function measurePerimeterRouteLength(
  cells: Cell[][],
  perimeterPath: Position[],
): number {
  let length = 0;
  for (let i = 0; i < perimeterPath.length - 1; i++) {
    if (!hasOpenPassageBetween(cells, perimeterPath[i], perimeterPath[i + 1])) {
      break;
    }
    length++;
  }
  return length;
}

function addStrategicLoops(
  cells: Cell[][],
  rows: number,
  cols: number,
  start: Position,
  goals: Position[],
  outerRouteCells: Position[],
  targetLoops: number,
): { opened: number; quality: number } {
  const goalSet = buildGoalSet(goals);
  const outerRouteSet = new Set(outerRouteCells.map((cell) => positionKey(cell)));
  const reservedCells = new Set<string>();
  const wallDirs: Direction[] = ["east", "south"];
  let opened = 0;
  let totalQuality = 0;

  while (opened < targetLoops) {
    const startDistances = buildDistanceMap(cells, rows, cols, [start]);
    const candidates: Array<{
      a: Position;
      b: Position;
      weight: number;
    }> = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        for (const dir of wallDirs) {
          if (!cells[row][col].walls[dir]) continue;

          const a = { row, col };
          const { dr, dc } = DIR_DELTA[dir];
          const b = { row: row + dr, col: col + dc };
          if (!isInBounds(b.row, b.col, rows, cols)) continue;
          if (goalSet.has(positionKey(a)) || goalSet.has(positionKey(b))) continue;
          if (reservedCells.has(positionKey(a)) || reservedCells.has(positionKey(b))) {
            continue;
          }

          const degreeA = 4 - countClosedWalls(cells[a.row][a.col]);
          const degreeB = 4 - countClosedWalls(cells[b.row][b.col]);
          const nearCenter = Math.min(
            minDistanceToGoals(a, goals),
            minDistanceToGoals(b, goals),
          );
          const onOuterRoute =
            outerRouteSet.has(positionKey(a)) || outerRouteSet.has(positionKey(b));
          const touchesDeadEnd = degreeA === 1 || degreeB === 1;
          const startDistanceGap =
            startDistances[a.row][a.col] >= 0 && startDistances[b.row][b.col] >= 0
              ? Math.abs(startDistances[a.row][a.col] - startDistances[b.row][b.col])
              : 0;

          let weight = 0;
          if (onOuterRoute) weight += 4;
          if (nearCenter >= 2 && nearCenter <= 4) {
            weight += 4.5 - nearCenter * 0.7;
          }
          if (touchesDeadEnd) weight += 3;
          if (degreeA >= 2 || degreeB >= 2) weight += 1.5;
          weight += Math.min(4, startDistanceGap * 0.6);
          if (nearCenter < 2 && !onOuterRoute) weight -= 2;

          if (weight > 2) {
            candidates.push({ a, b, weight });
          }
        }
      }
    }

    if (candidates.length === 0) break;

    candidates.sort((left, right) => right.weight - left.weight);
    const choice = pickWeighted(
      candidates.slice(0, 8).map((candidate) => ({
        value: candidate,
        weight: candidate.weight,
      })),
    );
    openPassageBetween(cells, choice.a, choice.b);
    reservedCells.add(positionKey(choice.a));
    reservedCells.add(positionKey(choice.b));
    opened++;
    totalQuality += choice.weight;
  }

  return {
    opened,
    quality: opened > 0 ? totalQuality / opened : 0,
  };
}

function measureCenterApproachDiversity(
  cells: Cell[][],
  rows: number,
  cols: number,
  goals: Position[],
): number {
  const entrances = getGoalEntrances(cells, goals, rows, cols).map(
    (gateway) => gateway.outer,
  );
  if (entrances.length < 2) return entrances.length;

  const blockedGoals = buildGoalSet(goals);
  let totalDistance = 0;
  let pairCount = 0;
  let minDistance = Number.POSITIVE_INFINITY;

  for (let i = 0; i < entrances.length; i++) {
    const distances = buildDistanceMap(cells, rows, cols, [entrances[i]], blockedGoals);
    for (let j = i + 1; j < entrances.length; j++) {
      const distance = distances[entrances[j].row][entrances[j].col];
      if (distance < 0) continue;
      const cappedDistance = Math.min(12, distance);
      totalDistance += cappedDistance;
      pairCount++;
      minDistance = Math.min(minDistance, cappedDistance);
    }
  }

  if (pairCount === 0) return entrances.length;

  return totalDistance / pairCount + (Number.isFinite(minDistance) ? minDistance * 0.5 : 0);
}

function scoreMaze(
  candidate: MazeCandidate,
  rows: number,
  cols: number,
  start: Position,
  goals: Position[],
  difficulty: Difficulty,
): number {
  const { cells, perimeterRouteLength, targetedLoops, targetedLoopQuality } = candidate;
  const reachableCells = countReachableCells(cells, rows, cols, start);
  if (reachableCells < rows * cols) {
    return -1_000_000 - (rows * cols - reachableCells) * 1_000;
  }

  let deadEnds = 0;
  let junctions = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const openDegree = 4 - countClosedWalls(cells[row][col]);
      if (openDegree === 1) deadEnds++;
      if (openDegree >= 3) junctions++;
    }
  }

  const shortestPath = shortestPathLength(cells, rows, cols, start, goals);
  const centerEntrances = countGoalEntrances(cells, goals, rows, cols);
  const centerApproachDiversity = measureCenterApproachDiversity(
    cells,
    rows,
    cols,
    goals,
  );
  const cycles = countOpenEdges(cells, rows, cols) - rows * cols + 1;
  const area = rows * cols;

  const targetCycles =
    difficulty === "easy"
      ? Math.max(6, Math.floor(area * 0.04))
      : difficulty === "medium"
        ? Math.max(4, Math.floor(area * 0.03))
        : Math.max(3, Math.floor(area * 0.02));

  const targetDeadEnds =
    difficulty === "easy"
      ? Math.floor(area * 0.08)
      : difficulty === "medium"
        ? Math.floor(area * 0.14)
        : Math.floor(area * 0.19);

  const centerEntranceScore =
    70 -
    Math.abs(centerEntrances - 3) * 20 -
    Math.max(0, centerEntrances - 3) * 12;
  const outerDecoyScore =
    perimeterRouteLength * 5 +
    Math.max(0, perimeterRouteLength - shortestPath) * 2.5;
  const loopScore =
    targetedLoops * 10 + targetedLoopQuality * 5;

  return (
    shortestPath * 4 +
    centerEntranceScore +
    centerApproachDiversity * 8 +
    outerDecoyScore +
    loopScore +
    junctions * 2 -
    Math.abs(cycles - targetCycles) * 12 -
    Math.abs(deadEnds - targetDeadEnds) * 2
  );
}

function createCells(rows: number, cols: number): Cell[][] {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => createCell(row, col)),
  );
}

function buildMazeCandidate(
  rows: number,
  cols: number,
  difficulty: Difficulty,
  start: Position,
  goals: Position[],
): MazeCandidate {
  const profile = sampleProfile(difficulty);
  const cells = createCells(rows, cols);
  const visited: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(false),
  );
  const active: ActiveCell[] = [{ ...start, heading: null }];
  visited[start.row][start.col] = true;

  while (active.length > 0) {
    const index = chooseActiveIndex(active, profile);
    const current = active[index];
    const neighbors = getUnvisitedNeighbors(current, visited, rows, cols);

    if (neighbors.length === 0) {
      active.splice(index, 1);
      continue;
    }

    const next = chooseNeighbor(current, neighbors, profile, rows, cols);
    openPassageBetween(cells, current, next);
    visited[next.row][next.col] = true;
    active[index] = { ...current, heading: next.dir };
    active.push({ row: next.row, col: next.col, heading: next.dir });
  }

  ensureGoalAreaOpen(cells, goals);
  carveCenterApproaches(
    cells,
    goals,
    rows,
    cols,
    profile.centerEntranceTarget,
    profile.centerStemLength,
  );
  const perimeterPath = getPerimeterPath(rows, cols);
  const carvedSegments = carveOuterRoute(
    cells,
    perimeterPath,
    profile.perimeterCoverage,
  );
  const strategicLoops = addStrategicLoops(
    cells,
    rows,
    cols,
    start,
    goals,
    perimeterPath.slice(0, carvedSegments + 1),
    profile.strategicLoopTarget,
  );
  trimCenterEntrancesSafely(
    cells,
    goals,
    rows,
    cols,
    start,
    profile.centerEntranceTarget,
  );

  return {
    cells,
    perimeterRouteLength: measurePerimeterRouteLength(cells, perimeterPath),
    targetedLoops: strategicLoops.opened,
    targetedLoopQuality: strategicLoops.quality,
  };
}

export function generateMaze(
  size: GridSize = 16,
  difficulty: Difficulty = "medium"
): Maze {
  const rows = size;
  const cols = size;
  const startRow = rows - 1;
  const startCol = 0;
  const goals = getGoalCells(rows, cols);
  const start = { row: startRow, col: startCol };

  const candidateCount = difficulty === "hard" ? 5 : 4;
  let bestCandidate = buildMazeCandidate(rows, cols, difficulty, start, goals);
  let bestScore = scoreMaze(bestCandidate, rows, cols, start, goals, difficulty);

  for (let i = 1; i < candidateCount; i++) {
    const candidate = buildMazeCandidate(rows, cols, difficulty, start, goals);
    const score = scoreMaze(candidate, rows, cols, start, goals, difficulty);
    if (score > bestScore) {
      bestCandidate = candidate;
      bestScore = score;
    }
  }

  return {
    rows,
    cols,
    cells: bestCandidate.cells,
    start,
    goals,
  };
}

export function cloneMaze(maze: Maze): Maze {
  const cells = maze.cells.map((row) =>
    row.map((cell) => ({
      ...cell,
      walls: { ...cell.walls },
    }))
  );
  return {
    ...maze,
    cells,
    goals: maze.goals.map((g) => ({ ...g })),
    start: { ...maze.start },
  };
}
