import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ALL_BODIES, findBody } from "./data/solarSystem";
import { SPEED_STEPS } from "./data/destinations";
import { createSim } from "./lib/sim";
import { ControlBar } from "./ui/ControlBar";
import { InfoPanel } from "./ui/InfoPanel";
import { Intro } from "./ui/Intro";
import { NavPanel } from "./ui/NavPanel";
import { SceneErrorBoundary, SceneLoading, SceneUnavailable } from "./ui/SceneErrorBoundary";

const SolarSystemScene = lazy(() => import("./scene/SolarSystemScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    const context=c.getContext("webgl2") ?? c.getContext("webgl");
    if(!context)return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function SolarExplorer() {
  const sim = useRef(createSim()).current;
  const [webgl] = useState(hasWebGL);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [loadFailed,setLoadFailed]=useState(false);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [resetToken, setResetToken] = useState(0);
  const [paused, setPaused] = useState(reducedMotion);
  const [speedIndex, setSpeedIndex] = useState(2);
  const [lowFx, setLowFx] = useState(() => window.innerWidth < 768 && (navigator.hardwareConcurrency || 4) <= 4);
  const [showLabels, setShowLabels] = useState(true);
  const [showOrbits, setShowOrbits] = useState(true);

  sim.paused = paused;
  sim.speed = SPEED_STEPS[speedIndex] ?? 1;

  const select = useCallback((id: string) => { setSelectedId(id); setFocusId(id); }, []);
  const reset = useCallback(() => { setSelectedId(null); setFocusId(null); setResetToken((t) => t + 1); }, []);
  const enter = () => { setLeaving(true); setResetToken(t=>t+1); };
  useEffect(()=>{if(!leaving)return;const timer=window.setTimeout(()=>setEntered(true),reducedMotion?0:900);return()=>window.clearTimeout(timer);},[leaving,reducedMotion]);
  useEffect(()=>{if(ready)return;const timer=window.setTimeout(()=>setLoadFailed(true),60000);return()=>window.clearTimeout(timer);},[ready]);

  useEffect(() => {
    if (!entered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.matches("input,textarea,select") || e.target.isContentEditable)) return;
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); setPaused((p) => !p); }
      else if (e.key === "r" || e.key === "R") reset();
      else if (e.key === "Escape") {setSelectedId(null);setFocusId(null);}
      else if (e.key === "[") setSpeedIndex((i) => Math.max(0, i - 1));
      else if (e.key === "]") setSpeedIndex((i) => Math.min(SPEED_STEPS.length - 1, i + 1));
      else if (/^[0-8]$/.test(e.key)) { const b = ALL_BODIES[Number(e.key)]; if (b) select(b.id); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, reset, select]);

  if (!webgl||loadFailed) return <SceneUnavailable />;
  const body = findBody(selectedId);

  return (
    <main className="fixed inset-0 overflow-hidden bg-background">
      <div className="absolute inset-0" role="application" aria-label="Interactive 3D solar system. Drag to orbit, scroll to zoom, right-drag to pan, W A S D to fly.">
        <SceneErrorBoundary>
          <Suspense fallback={<SceneLoading/>}>
            <SolarSystemScene
              active={entered} sim={sim} selectedId={selectedId} focusId={focusId} resetToken={resetToken}
              lowFx={lowFx} showLabels={showLabels && entered} showOrbits={showOrbits} reducedMotion={reducedMotion}
              onSelect={select} onFreeFly={() => setFocusId(null)} onReady={() => setReady(true)}
            />
          </Suspense>
        </SceneErrorBoundary>
      </div>

      {!entered && <Intro solar ready={ready} leaving={leaving} onEnter={enter} />}

      {entered && (
        <div className="hud-enter pointer-events-none absolute inset-0 flex flex-col p-3 md:p-5">
          <header className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold tracking-normal text-foreground">COSMOS</p>
              <p className="font-mono text-[10px] tracking-normal text-muted-foreground uppercase">Universe Explorer</p>
            </div>
            <div className="glass rounded-lg px-3 py-2 text-right font-mono text-[10px] tracking-[0.18em] uppercase" aria-live="polite">
              <p className="text-foreground">{body ? `Tracking · ${body.name}` : "Free view"}</p>
              <p className="text-muted-foreground">{paused ? "Orbits paused" : "Orbits running"} · ×{sim.speed}</p>
              <p className="text-muted-foreground/70">Illustrative scale — not to scale</p>
            </div>
          </header>

          <div className="mt-auto flex flex-col gap-3 md:mt-4 md:flex-1 md:flex-row md:items-start md:justify-between">
            <div className="order-2 md:order-1 md:w-48"><NavPanel selectedId={selectedId} onSelect={select} /></div>
            {body && <div className="order-1 md:order-2 md:w-80"><InfoPanel body={body} onClose={() => {setSelectedId(null);setFocusId(null);}} /></div>}
          </div>

          <footer className="mt-3 flex flex-col items-center gap-2">
            <ControlBar
              paused={paused} speedIndex={speedIndex} lowFx={lowFx} showLabels={showLabels} showOrbits={showOrbits}
              onTogglePause={() => setPaused((p) => !p)} onSpeedIndex={setSpeedIndex} onReset={reset}
              onToggleLowFx={() => setLowFx((v) => !v)} onToggleLabels={() => setShowLabels((v) => !v)} onToggleOrbits={() => setShowOrbits((v) => !v)}
            />
            <p className="hidden font-mono text-[10px] tracking-[0.15em] text-muted-foreground/80 uppercase md:block">
              Drag orbit · Scroll zoom · Right-drag pan · WASD/QE fly (Shift boost) · Click a planet · Space pause · R reset
            </p>
          </footer>
        </div>
      )}
    </main>
  );
}
