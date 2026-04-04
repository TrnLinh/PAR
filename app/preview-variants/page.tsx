"use client";
import Slide01_V1_Editorial from "@/components/slides/variants/Slide01_V1_Editorial";
import Slide01_V2_DiagonalSplit from "@/components/slides/variants/Slide01_V2_DiagonalSplit";
import Slide01_V3_MonumentalStack from "@/components/slides/variants/Slide01_V3_MonumentalStack";
import Slide01_V4_CardCollision from "@/components/slides/variants/Slide01_V4_CardCollision";
import Slide01_V5_BlueprintGrid from "@/components/slides/variants/Slide01_V5_BlueprintGrid";

const variants = [
  { name: "V1 — Editorial", description: "Asymmetric left-aligned, giant vertical blue panel accent on the right", component: Slide01_V1_Editorial },
  { name: "V2 — Diagonal Split", description: "Blue vs yellow diagonal clash with a rotating VS badge at center", component: Slide01_V2_DiagonalSplit },
  { name: "V3 — Monumental Stack", description: "Full-width horizontal color bands, poster-style stacked rows", component: Slide01_V3_MonumentalStack },
  { name: "V4 — Card Collision", description: "Two tilted neobrutalist cards crashing into each other", component: Slide01_V4_CardCollision },
  { name: "V5 — Blueprint Grid", description: "Structured 3-column grid, control-panel aesthetic", component: Slide01_V5_BlueprintGrid },
];

export default function PreviewVariants() {
  return (
    <div className="min-h-screen bg-[#121212] p-8 overflow-auto">
      <style>{`
        body { overflow: auto !important; }
      `}</style>
      <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2">
        Title Slide Variants
      </h1>
      <p className="text-white/40 text-sm mb-10">
        Pick the layout you like best. Each preserves the existing color palette and neobrutalist styling.
      </p>
      <div className="flex flex-col gap-12">
        {variants.map(({ name, description, component: Component }, i) => (
          <div key={i}>
            <div className="flex items-baseline gap-4 mb-3">
              <span className="text-lg font-black text-white uppercase">{name}</span>
              <span className="text-sm text-white/30">{description}</span>
            </div>
            <div
              className="relative border-2 border-white/10 overflow-hidden"
              style={{ width: "100%", aspectRatio: "16 / 9" }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100vw",
                    height: "100vh",
                    transform: "scale(var(--preview-scale))",
                    transformOrigin: "top left",
                  }}
                >
                  <Component />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        :root {
          --preview-scale: calc(min(100vw - 64px, 1400px) / 100vw);
        }
      `}</style>
    </div>
  );
}
