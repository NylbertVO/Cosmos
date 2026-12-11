import { Eye, EyeOff, Gauge, Orbit, Pause, Play, RotateCcw, Tag } from "lucide-react";
import { SPEED_STEPS } from "../data/destinations";

interface Props {
  paused: boolean;
  speedIndex: number;
  lowFx: boolean;
  showLabels: boolean;
  showOrbits: boolean;
  onTogglePause: () => void;
  onSpeedIndex: (i: number) => void;
  onReset: () => void;
  onToggleLowFx: () => void;
  onToggleLabels: () => void;
  onToggleOrbits: () => void;
}

export function ControlBar(p: Props) {
  const speed = SPEED_STEPS[p.speedIndex] ?? 1;
  return (
    <div role="toolbar" aria-label="Simulation controls" className="glass pointer-events-auto flex items-center gap-1 rounded-full px-2 py-1.5">
      <button type="button" className="icon-btn" onClick={p.onTogglePause} aria-label={p.paused ? "Resume orbits (Space)" : "Pause orbits (Space)"} title={p.paused ? "Resume (Space)" : "Pause (Space)"}>
        {p.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
      <label className="flex items-center gap-2 px-2" title="Orbit speed ( [ and ] )">
        <span className="sr-only">Orbit speed</span>
        <Gauge className="h-4 w-4 text-muted-foreground" aria-hidden />
        <input
          type="range"
          min={0}
          max={SPEED_STEPS.length - 1}
          step={1}
          value={p.speedIndex}
          onChange={(e) => p.onSpeedIndex(Number(e.target.value))}
          aria-valuetext={`${speed} times`}
          className="speed-range w-20 sm:w-28"
        />
        <span className="w-10 font-mono text-xs text-foreground tabular-nums">×{speed}</span>
      </label>
      <span className="mx-1 h-5 w-px bg-border" aria-hidden />
      <button type="button" className="icon-btn" onClick={p.onReset} aria-label="Reset view (R)" title="Reset view (R)">
        <RotateCcw className="h-4 w-4" />
      </button>
      <button type="button" className="icon-btn" onClick={p.onToggleOrbits} aria-pressed={p.showOrbits} aria-label="Show orbit paths" title="Orbit paths">
        <Orbit className={`h-4 w-4 ${p.showOrbits ? "" : "opacity-40"}`} />
      </button>
      <button type="button" className="icon-btn" onClick={p.onToggleLabels} aria-pressed={p.showLabels} aria-label="Show labels" title="Labels">
        <Tag className={`h-4 w-4 ${p.showLabels ? "" : "opacity-40"}`} />
      </button>
      <button type="button" className="icon-btn" onClick={p.onToggleLowFx} aria-pressed={p.lowFx} aria-label="Low effects mode" title={p.lowFx ? "Low effects: on" : "Low effects: off"}>
        {p.lowFx ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}
