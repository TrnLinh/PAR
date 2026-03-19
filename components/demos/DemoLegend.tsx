"use client";

interface DemoLegendProps {
  accentColor: string;
  accentLabel: string;
  secondaryLabel?: string;
}

export default function DemoLegend({
  accentColor,
  accentLabel,
  secondaryLabel = "Goal / target",
}: DemoLegendProps) {
  return (
    <div className="border-3 border-[#121212] bg-white px-3 py-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#121212]/40 mr-0.5">Legend</span>
        <LegendChip color="#1040C0" label="Start" />
        <LegendChip color="#F0C020" label={secondaryLabel} />
        <LegendChip color={accentColor} label={accentLabel} />
        <LegendChip color="#D02020" label="Frontier" />
        <LegendChip color="#999999" label="Unknown" />
      </div>
    </div>
  );
}

function LegendChip({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 border border-[#121212]/30 bg-[#F0F0F0] px-2 py-0.5 text-xs text-[#121212]/70 font-medium">
      <span
        className="h-2.5 w-2.5 shrink-0"
        style={{ backgroundColor: color }}
      />
      <span>{label}</span>
    </div>
  );
}
