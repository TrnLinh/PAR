# Right Panel Redesign — Flood Fill Demo

## Problem

The current right panel uses **4 separate bordered cards** stacked vertically, each with generous padding (`px-5 py-4`, `text-lg`, `py-3` buttons). This creates:

- Too much vertical dead space and visual weight
- Wrapped rows in DemoControls due to oversized buttons
- Redundancy between Legend and Overlays (both show the same color-coded items)
- Large empty "Press Start" placeholder consuming a full card height

---

## Design Direction

**Utilitarian cockpit** — dense, functional, engineer-friendly. Think flight instrument panel: every pixel earns its place, grouped by function, readable at a glance.

---

## Proposed Layout

One single container card replaces the 4 separate cards, divided into 3 compact zones:

```
┌─────────────────────────────────────────┐
│  STATUS BAR (inline)                    │
│  Exploring · 42 steps · 7 turns · 18   │
│  explored · Run cost: —                 │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │
│  LEGEND + OVERLAYS (merged)             │
│  ● Start    ● Goal      ○ Unknown      │
│  ☑ Flood    ☑ Walls     ☑ Explored     │
│  ☑ Frontier ☑ Route                    │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │
│  CONTROLS                               │
│  [Explore][Fast Run]   [▶ Start]        │
│  Step · Reset · 1x                      │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │
│  [5][9][16][20]  ↻ Randomize            │
│  Easy [Medium] Hard                     │
└─────────────────────────────────────────┘
```

---

## Zone-by-Zone Spec

### 1. Status Bar (top)

| Before                                                                          | After                                                                             |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Separate card, large stat tiles (`min-w-[88px]`, `text-xl`, individual borders) | Single inline row of `label: value` pairs, separated by `·` dots or thin dividers |
| "Press Start" placeholder fills entire card                                     | Compact single-line hint: `Press Start to begin` in muted text                    |

**Layout:** Horizontal inline text, `text-xs` labels in `white/35`, values in `text-sm font-mono` with accent or white color. Mode value gets the accent color. No individual bordered tiles.

**Example rendering:**

```
Exploring · 42 steps · 7 turns · 18 explored · Cost: —
```

Status text (if any) appears below as a single muted line.

---

### 2. Legend + Overlays (merged)

**Key insight:** Legend and Overlays both describe the same visual layer system. Merging them removes an entire card and eliminates redundancy.

| Item             | Color     | Toggleable?       |
| ---------------- | --------- | ----------------- |
| Start            | `#00e676` | No (always shown) |
| Goal             | `#ffc107` | No (always shown) |
| Unknown          | `#6b7280` | No (always shown) |
| Flood values     | `#67d4e8` | Yes — checkbox    |
| Discovered walls | `#67d4e8` | Yes — checkbox    |
| Explored cells   | `#67d4e8` | Yes — checkbox    |
| Frontier         | `#ff4081` | Yes — checkbox    |
| Route trace      | `#67d4e8` | Yes — checkbox    |

**Layout:** 3-column grid of small items. Each item is:

- Non-toggleable: `● dot` + `label` (static legend entry)
- Toggleable: `☑ checkbox` colored by accent + `label` (click to toggle)

Remove the pill/chip borders on individual items — just use the colored dot/checkbox and label text directly. This is much denser.

**Size:** `text-xs`, `gap-x-4 gap-y-1.5`, no per-item borders or padding.

---

### 3. Controls (bottom)

**Reductions:**

- Buttons from `text-lg py-3 px-5-6` → `text-sm py-1.5 px-3`
- Remove text labels from Step/Reset where icons suffice, or keep short text
- Tighter groupings with `gap-1.5` instead of `gap-3`

**Sub-rows:**

| Row                       | Content                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| **A — Mode + Playback**   | `[Explore][Fast Run]` mode toggle · separator · `[▶ Start]` accent button |
| **B — Secondary actions** | `Step` · `Reset` · `1x` speed — all same-size compact buttons             |
| **C — Grid + Randomize**  | `[5][9][16][20]` size selector · `↻ Randomize` button                     |
| **D — Difficulty**        | `Easy` `[Medium]` `Hard` toggle group                                     |

Each row uses `flex items-center gap-1.5` for tight horizontal packing.

---

## Size Comparison

| Metric              | Before                | After (est.)            |
| ------------------- | --------------------- | ----------------------- |
| Cards               | 4 separate            | 1 unified               |
| Vertical height     | ~420px                | ~260px                  |
| Padding per section | `px-5 py-4`           | `px-3 py-2.5`           |
| Button height       | `py-3` (~48px)        | `py-1.5` (~32px)        |
| Font sizes          | `text-lg` / `text-xl` | `text-sm` / `text-xs`   |
| Legend items        | bordered pills        | inline dots + text      |
| Overlay toggles     | bordered pills        | small checkboxes inline |

---

## Visual Refinements

- **Single container** with a subtle `border border-white/8` and `bg-[#11131b]/80` — same dark glass as before but only one wrapper
- **Section dividers** are thin `border-t border-white/6` lines, not separate cards
- **Accent glow** on the active Start button only (not on every element)
- **Compact checkbox** styling: small 12px checkboxes with the accent color, no outer pill border
- **Monospace values** in the stats row for alignment (`font-mono tabular-nums`)

---

## What Stays the Same

- All functionality preserved (every toggle, button, and control)
- Same color scheme and accent color (`#67d4e8`)
- Same dark theme aesthetic
- Responsive: still works in the `minmax(320px, 0.8fr)` column

---

## Implementation Plan

1. Create a new unified `FloodFillPanel` component (or inline in the slide) that contains all 3 zones
2. Keep `DemoControls` and `StatsPanel` as shared components but pass a `compact` prop or create compact variants
3. The merged Legend+Overlays section is custom to this slide (since the toggle states are local)
4. Alternatively, modify the existing shared components to accept a `compact` mode if this pattern will be reused for the Dijkstra demo slide too
