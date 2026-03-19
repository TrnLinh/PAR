import { Maze, Position, MouseState, Heading } from "@/lib/maze/types";

export interface RenderOptions {
  showFloodValues?: boolean;
  showDiscoveredWalls?: boolean;
  showFinalPath?: boolean;
  showOptimalPath?: boolean;
  showExplored?: boolean;
  showFrontier?: boolean;
  showGraphEdges?: boolean;
  accentColor?: string;
  accentDim?: string;
  mouseColor?: string;
  pathColor?: string;
  optimalPathColor?: string;
  algorithmLabel?: string;
}

export interface RenderState {
  discoveredWalls: boolean[][];
  floodValues: number[][];
  explored: boolean[][];
  path: Position[];
  optimalPath: Position[];
  frontier: Position[];
  mouse: MouseState;
  mode: string;
  graphEdges?: { from: Position; to: Position }[];
}

const HEADING_ANGLES: Record<Heading, number> = {
  north: -Math.PI / 2,
  east: 0,
  south: Math.PI / 2,
  west: Math.PI,
};

function drawPathLine(
  ctx: CanvasRenderingContext2D,
  path: Position[],
  offsetX: number,
  offsetY: number,
  gridSize: number,
  color: string,
  lineWidth: number,
  lineDash: number[] = [],
  lineCap: CanvasLineCap = "round",
  lineJoin: CanvasLineJoin = "round",
) {
  if (path.length < 2) return;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = lineCap;
  ctx.lineJoin = lineJoin;
  ctx.setLineDash(lineDash);
  ctx.beginPath();
  ctx.moveTo(
    offsetX + (path[0].col + 0.5) * gridSize,
    offsetY + (path[0].row + 0.5) * gridSize,
  );
  for (let i = 1; i < path.length; i++) {
    ctx.lineTo(
      offsetX + (path[i].col + 0.5) * gridSize,
      offsetY + (path[i].row + 0.5) * gridSize,
    );
  }
  ctx.stroke();
  ctx.restore();
}

function drawPathPoints(
  ctx: CanvasRenderingContext2D,
  path: Position[],
  offsetX: number,
  offsetY: number,
  gridSize: number,
  color: string,
  size: number,
  shape: "square" | "circle",
) {
  ctx.save();
  ctx.fillStyle = color;
  for (const point of path) {
    const x = offsetX + (point.col + 0.5) * gridSize;
    const y = offsetY + (point.row + 0.5) * gridSize;
    if (shape === "circle") {
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  }
  ctx.restore();
}

export function renderMaze(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  maze: Maze,
  state: RenderState,
  options: RenderOptions = {},
) {
  const {
    showFloodValues = false,
    showDiscoveredWalls = true,
    showFinalPath = true,
    showOptimalPath = true,
    showExplored = true,
    showFrontier = false,
    showGraphEdges = false,
    accentDim = "#1040C044",
    mouseColor = "#1040C0",
    pathColor = "#1040C0",
    optimalPathColor = "#198754",
  } = options;

  const W = canvas.clientWidth || canvas.width;
  const H = canvas.clientHeight || canvas.height;
  const padding = 18;
  const gridSize = Math.min(
    (W - padding * 2) / maze.cols,
    (H - padding * 2) / maze.rows,
  );
  const offsetX = (W - gridSize * maze.cols) / 2;
  const offsetY = (H - gridSize * maze.rows) / 2;
  const showComparisonPaths =
    state.mode === "done" && showOptimalPath && state.optimalPath.length > 1;

  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = "#F0F0F0";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#D0D0D0";
  ctx.lineWidth = 1;
  for (let r = 0; r <= maze.rows; r++) {
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY + r * gridSize);
    ctx.lineTo(offsetX + maze.cols * gridSize, offsetY + r * gridSize);
    ctx.stroke();
  }
  for (let c = 0; c <= maze.cols; c++) {
    ctx.beginPath();
    ctx.moveTo(offsetX + c * gridSize, offsetY);
    ctx.lineTo(offsetX + c * gridSize, offsetY + maze.rows * gridSize);
    ctx.stroke();
  }

  if (showDiscoveredWalls) {
    for (let r = 0; r < maze.rows; r++) {
      for (let c = 0; c < maze.cols; c++) {
        if (!state.discoveredWalls[r]?.[c]) {
          const x = offsetX + c * gridSize;
          const y = offsetY + r * gridSize;
          ctx.fillStyle = "#E0E0E0cc";
          ctx.fillRect(x + 1, y + 1, gridSize - 2, gridSize - 2);
          const hasFloodValue =
            showFloodValues &&
            state.floodValues[r]?.[c] !== undefined &&
            state.floodValues[r][c] < 9999;
          const isGoal = maze.goals.some((g) => g.row === r && g.col === c);
          const isStart = maze.start.row === r && maze.start.col === c;
          if (gridSize > 22 && !hasFloodValue && !isGoal && !isStart) {
            ctx.fillStyle = "#12121240";
            ctx.font = `600 ${Math.max(10, gridSize * 0.28)}px var(--font-jetbrains), monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("?", x + gridSize / 2, y + gridSize / 2);
          }
        }
      }
    }
  }

  for (const g of maze.goals) {
    ctx.fillStyle = "#F0C02033";
    ctx.fillRect(
      offsetX + g.col * gridSize,
      offsetY + g.row * gridSize,
      gridSize,
      gridSize,
    );
  }

  ctx.fillStyle = "#1040C033";
  ctx.fillRect(
    offsetX + maze.start.col * gridSize,
    offsetY + maze.start.row * gridSize,
    gridSize,
    gridSize,
  );

  if (gridSize > 20) {
    ctx.font = `700 ${Math.max(10, gridSize * 0.24)}px var(--font-jetbrains), monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1040C0";
    ctx.fillText(
      "S",
      offsetX + (maze.start.col + 0.5) * gridSize,
      offsetY + (maze.start.row + 0.5) * gridSize,
    );
    ctx.fillStyle = "#F0C020";
    for (const g of maze.goals) {
      ctx.fillText(
        "G",
        offsetX + (g.col + 0.5) * gridSize,
        offsetY + (g.row + 0.5) * gridSize,
      );
    }
  }

  if (showExplored) {
    for (let r = 0; r < maze.rows; r++) {
      for (let c = 0; c < maze.cols; c++) {
        if (state.explored[r]?.[c]) {
          ctx.fillStyle = accentDim;
          ctx.fillRect(
            offsetX + c * gridSize + 1,
            offsetY + r * gridSize + 1,
            gridSize - 2,
            gridSize - 2,
          );
        }
      }
    }
  }

  if (showFrontier && state.frontier.length > 0) {
    for (const f of state.frontier) {
      const x = offsetX + (f.col + 0.5) * gridSize;
      const y = offsetY + (f.row + 0.5) * gridSize;
      ctx.save();
      ctx.strokeStyle = "#D02020";
      ctx.lineWidth = Math.max(2, gridSize * 0.08);
      ctx.beginPath();
      ctx.arc(x, y, gridSize * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  if (showGraphEdges && state.mode !== "done" && state.graphEdges) {
    ctx.save();
    ctx.strokeStyle = "#F0C02088";
    ctx.lineWidth = Math.max(1, gridSize * 0.035);
    ctx.setLineDash([gridSize * 0.12, gridSize * 0.1]);
    for (const edge of state.graphEdges) {
      const x1 = offsetX + (edge.from.col + 0.5) * gridSize;
      const y1 = offsetY + (edge.from.row + 0.5) * gridSize;
      const x2 = offsetX + (edge.to.col + 0.5) * gridSize;
      const y2 = offsetY + (edge.to.row + 0.5) * gridSize;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (showComparisonPaths) {
    drawPathLine(
      ctx,
      state.optimalPath,
      offsetX,
      offsetY,
      gridSize,
      "#19875455",
      Math.max(6, gridSize * 0.28),
      [],
      "round",
      "round",
    );
    drawPathLine(
      ctx,
      state.optimalPath,
      offsetX,
      offsetY,
      gridSize,
      optimalPathColor,
      Math.max(2, gridSize * 0.1),
      [gridSize * 0.2, gridSize * 0.14],
      "round",
      "round",
    );
    drawPathPoints(
      ctx,
      state.optimalPath,
      offsetX,
      offsetY,
      gridSize,
      optimalPathColor,
      Math.max(2, gridSize * 0.06),
      "circle",
    );
  }

  if (showFinalPath && state.path.length > 1) {
    drawPathLine(
      ctx,
      state.path,
      offsetX,
      offsetY,
      gridSize,
      pathColor,
      showComparisonPaths ? Math.max(3, gridSize * 0.13) : Math.max(3, gridSize * 0.15),
      [],
      "square",
      "miter",
    );

    for (let i = 0; i < state.path.length; i++) {
      const p = state.path[i];
      ctx.save();
      ctx.fillStyle = i === state.path.length - 1 ? mouseColor : pathColor;
      ctx.globalAlpha = i === state.path.length - 1 ? 1 : 0.45;
      const half = Math.max(2, gridSize * 0.08);
      ctx.fillRect(
        offsetX + (p.col + 0.5) * gridSize - half,
        offsetY + (p.row + 0.5) * gridSize - half,
        half * 2,
        half * 2,
      );
      ctx.restore();
    }
  }

  const wallColor = showDiscoveredWalls ? "#121212" : "#999999";
  ctx.strokeStyle = wallColor;
  ctx.lineWidth = Math.max(2.5, gridSize * 0.09);
  ctx.lineCap = "square";

  for (let r = 0; r < maze.rows; r++) {
    for (let c = 0; c < maze.cols; c++) {
      const shouldShow = !showDiscoveredWalls || state.discoveredWalls[r]?.[c];
      if (!shouldShow && showDiscoveredWalls) continue;

      const cell = maze.cells[r][c];
      const x = offsetX + c * gridSize;
      const y = offsetY + r * gridSize;

      if (cell.walls.north) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + gridSize, y);
        ctx.stroke();
      }
      if (cell.walls.south) {
        ctx.beginPath();
        ctx.moveTo(x, y + gridSize);
        ctx.lineTo(x + gridSize, y + gridSize);
        ctx.stroke();
      }
      if (cell.walls.west) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + gridSize);
        ctx.stroke();
      }
      if (cell.walls.east) {
        ctx.beginPath();
        ctx.moveTo(x + gridSize, y);
        ctx.lineTo(x + gridSize, y + gridSize);
        ctx.stroke();
      }
    }
  }

  ctx.strokeStyle = "#121212";
  ctx.lineWidth = Math.max(4, gridSize * 0.12);
  ctx.strokeRect(offsetX, offsetY, maze.cols * gridSize, maze.rows * gridSize);

  if (showFloodValues) {
    const fontSize = Math.max(10, Math.min(18, gridSize * 0.34));
    ctx.font = `500 ${fontSize}px var(--font-jetbrains), monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let r = 0; r < maze.rows; r++) {
      for (let c = 0; c < maze.cols; c++) {
        const val = state.floodValues[r]?.[c];
        if (val !== undefined && val < 9999) {
          ctx.fillStyle = state.discoveredWalls[r]?.[c]
            ? "#121212d9"
            : "#12121240";
          ctx.fillText(
            val.toString(),
            offsetX + (c + 0.5) * gridSize,
            offsetY + (r + 0.5) * gridSize,
          );
        }
      }
    }
  }

  if (state.mouse && state.mode !== "idle" && state.mode !== "done") {
    const mx = offsetX + (state.mouse.pos.col + 0.5) * gridSize;
    const my = offsetY + (state.mouse.pos.row + 0.5) * gridSize;
    const radius = gridSize * 0.3;

    ctx.save();
    ctx.fillStyle = mouseColor;

    ctx.translate(mx, my);
    ctx.rotate(HEADING_ANGLES[state.mouse.heading]);

    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(-radius * 0.7, -radius * 0.6);
    ctx.lineTo(-radius * 0.4, 0);
    ctx.lineTo(-radius * 0.7, radius * 0.6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  if (state.mode === "done" && state.path.length > 0) {
    const lastP = state.path[state.path.length - 1];
    const lx = offsetX + (lastP.col + 0.5) * gridSize;
    const ly = offsetY + (lastP.row + 0.5) * gridSize;
    ctx.save();
    ctx.fillStyle = mouseColor;
    const r = gridSize * 0.25;
    ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
    ctx.restore();
  }
}
