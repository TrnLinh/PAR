"use client";
import { DemoState } from "@/lib/maze/types";

interface StatsPanelProps {
  state: DemoState | null;
  accentColor?: string;
  showGraphNodes?: boolean;
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 text-xs">
      <span className="uppercase tracking-wider font-bold text-[#121212]/40">
        {label}
      </span>
      <span
        className="font-mono font-bold tabular-nums"
        style={{ color: color || "#121212" }}
      >
        {value}
      </span>
    </span>
  );
}

export default function StatsPanel({
  state,
  accentColor = "#1040C0",
  showGraphNodes = false,
}: StatsPanelProps) {
  const modeLabel = !state
    ? "Idle"
    : state.mode === "exploring"
      ? "Exploring"
      : state.mode === "fast_run"
        ? "Fast Run"
        : state.mode === "done"
          ? "Done"
          : "Idle";

  return (
    <div className="bg-[#F0F0F0] px-2.5 py-1 flex items-center justify-between gap-2">
      <div className="flex items-center gap-x-2.5 whitespace-nowrap">
        <Stat label="Mode" value={modeLabel} color={state ? accentColor : "#121212"} />
        <Sep />
        <Stat label="Steps" value={state?.steps ?? "—"} />
        <Stat label="Turns" value={state?.turns ?? "—"} />
        <Stat label="Explored" value={state?.cellsExplored ?? "—"} />
        {showGraphNodes && <Stat label="Nodes" value={state?.graphNodesProcessed ?? "—"} />}
        <Sep />
        <Stat
          label="Cost"
          value={state && state.finalRunCost > 0 ? state.finalRunCost.toFixed(1) : "—"}
          color="#F0C020"
        />
      </div>
      <span className="text-[11px] text-[#121212]/40 font-medium truncate">
        {state?.statusText ?? "\u00A0"}
      </span>
    </div>
  );
}

function Sep() {
  return <span className="text-[#121212]/15 select-none">|</span>;
}
