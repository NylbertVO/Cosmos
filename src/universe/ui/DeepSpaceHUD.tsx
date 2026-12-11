import { ArrowLeft, ArrowUpRight, ChevronDown, Compass, Eye, Gauge, CircleHelp, Menu, Pause, Play, RotateCcw, Tag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, DESTINATIONS, NAVIGATION_SPEEDS, type Destination } from "../data/destinations";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
interface Props { body: Destination|undefined; paused:boolean; lowFx:boolean; labels:boolean; speedIndex:number; onSelect:(id:string)=>void; onClose:()=>void; onReset:()=>void; onPause:()=>void; onLabels:()=>void; onLowFx:()=>void; onSpeed:(index:number)=>void; onSolar:()=>void }
export function DeepSpaceHUD(p:Props) {
  const [browser,setBrowser]=useState(false);
  const [collapsed,setCollapsed]=useState<string[]>([]);
  const [help,setHelp]=useState(false);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setBrowser(false);};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[]);
  return <div className="pointer-events-none absolute inset-0 z-10 flex flex-col p-4 md:p-7">
    <header className="flex shrink-0 items-start justify-between gap-3">
      <div><h1 className="font-display text-2xl font-semibold text-foreground">COSMOS<span className="text-primary">.</span></h1><p className="mt-1 font-mono text-[9px] text-muted-foreground uppercase">Universe Explorer / Deep Space</p></div>
      <div className="flex items-center gap-3"><p className="hidden text-right font-mono text-[10px] text-muted-foreground sm:block">DEEP SPACE<br/><span className="text-primary" aria-live="polite">{p.body?`Target · ${p.body.name}`:'Free exploration'}</span></p><Button variant="outline" size="icon" className="pointer-events-auto md:hidden" onClick={()=>setBrowser(v=>!v)} aria-label="Browse destinations" aria-expanded={browser}><Menu/></Button></div>
    </header>
    <div className="relative mt-5 flex min-h-0 flex-1 items-start justify-between gap-4">
      <nav aria-label="Deep-space destinations" className={`${browser?'flex':'hidden'} glass pointer-events-auto absolute inset-x-0 top-0 z-20 max-h-full flex-col overflow-y-auto rounded-lg p-3 md:relative md:inset-auto md:flex md:max-h-full md:w-56 md:shrink-0`}>
        <div className="mb-3 flex items-center justify-between px-2"><p className="font-mono text-[10px] text-muted-foreground uppercase">Destinations <span className="text-primary">/ {String(DESTINATIONS.length).padStart(2,"0")}</span></p><Button variant="ghost" size="icon" className="md:hidden" onClick={()=>setBrowser(false)} aria-label="Close destination browser"><X/></Button></div>
        {CATEGORIES.map(c=><section key={c} className="border-t border-border py-2"><Button variant="ghost" size="sm" className="w-full justify-between text-xs text-muted-foreground" onClick={()=>setCollapsed(v=>v.includes(c)?v.filter(x=>x!==c):[...v,c])} aria-expanded={!collapsed.includes(c)}>{c}<ChevronDown className={collapsed.includes(c)?'-rotate-90':''}/></Button>{!collapsed.includes(c)&&DESTINATIONS.filter(d=>d.category===c).map(d=><Button key={d.id} variant="ghost" className={`mt-1 h-auto w-full justify-start py-2 text-sm ${p.body?.id===d.id?'bg-secondary text-primary':'text-foreground'}`} onClick={()=>{p.onSelect(d.id);setBrowser(false);}} aria-pressed={p.body?.id===d.id}><Compass className="text-primary"/><span>{d.name}</span></Button>)}</section>)}
        <div className="mt-2 border-t border-border pt-3"><Button variant="ghost" size="sm" className="w-full justify-between text-muted-foreground" onClick={p.onSolar}>Solar System <ArrowUpRight/></Button></div>
      </nav>
      {p.body&&<aside key={p.body.id} aria-live="polite" aria-label={`${p.body.name} information`} className="glass panel-enter pointer-events-auto ml-auto flex w-full flex-col overflow-hidden rounded-lg max-h-[55dvh] md:max-h-full md:w-80">
        <header className="flex shrink-0 items-start justify-between gap-2 border-b border-border p-5"><div className="min-w-0"><p className="font-mono text-[10px] text-primary uppercase">{p.body.category}</p><h2 className="mt-2 font-display text-3xl text-foreground">{p.body.name}</h2><p className="mt-2 text-xs text-muted-foreground">{p.body.subtitle}</p></div><Button variant="ghost" size="icon" className="shrink-0" onClick={p.onClose} aria-label="Close information panel"><X/></Button></header>
        <div className="overflow-y-auto p-5 text-sm leading-relaxed"><h3 className="font-mono text-[10px] text-primary uppercase">Established science</h3><ul className="mt-3 space-y-3">{p.body.facts.map(f=><li key={f} className="border-l border-primary/40 pl-3">{f}</li>)}</ul><h3 className="mt-5 font-mono text-[10px] text-primary uppercase">Artistic visualization</h3><p className="mt-2 text-muted-foreground">{p.body.visualization}</p><a className="mt-5 inline-flex items-center gap-2 text-xs text-primary underline-offset-4 hover:underline" href={p.body.source.url} target="_blank" rel="noreferrer">{p.body.source.label}<ArrowUpRight className="size-3"/></a></div>
      </aside>}
    </div>
    <footer className="mt-4 flex shrink-0 flex-col items-center gap-3">
      <Dialog open={help} onOpenChange={setHelp}><DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg"><DialogTitle className="font-display text-2xl">Exploration controls</DialogTitle><DialogDescription>Deep space / Navigation</DialogDescription><dl className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm"><dt className="text-muted-foreground">Orbit</dt><dd>Drag</dd><dt className="text-muted-foreground">Zoom</dt><dd>Scroll or pinch</dd><dt className="text-muted-foreground">Pan</dt><dd>Right-drag or two-finger drag</dd><dt className="text-muted-foreground">Fly</dt><dd>W / A / S / D</dd><dt className="text-muted-foreground">Descend / rise</dt><dd>Q / E</dd><dt className="text-muted-foreground">Boost</dt><dd>Hold Shift</dd><dt className="text-muted-foreground">Pause motion</dt><dd>Space</dd><dt className="text-muted-foreground">Reset overview</dt><dd>R</dd><dt className="text-muted-foreground">Navigation speed</dt><dd>[ / ]</dd><dt className="text-muted-foreground">Close selection</dt><dd>Escape</dd></dl></DialogContent></Dialog>
      <div role="toolbar" aria-label="Deep-space controls" className="glass pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-lg p-2">
        <Button variant="ghost" size="icon" onClick={()=>setHelp(true)} aria-label="Exploration controls" title="Exploration controls"><CircleHelp/></Button>
        <Button variant="ghost" size="icon" onClick={p.onPause} aria-label={p.paused?'Resume ambient motion':'Pause ambient motion'} title={p.paused?'Resume ambient motion (Space)':'Pause ambient motion (Space)'} aria-pressed={!p.paused}>{p.paused?<Play/>:<Pause/>}</Button>
        <span className="mx-1 h-5 w-px bg-border"/>
        <label className="flex items-center gap-2 px-1" title="Navigation speed"><Gauge className="size-4 text-primary"/><span className="sr-only">Navigation speed</span><input className="speed-range w-16 sm:w-24" type="range" min={0} max={NAVIGATION_SPEEDS.length-1} value={p.speedIndex} onChange={e=>p.onSpeed(Number(e.target.value))} aria-valuetext={`${NAVIGATION_SPEEDS[p.speedIndex]} times`}/><span className="w-8 font-mono text-[10px]">×{NAVIGATION_SPEEDS[p.speedIndex]}</span></label>
        <Button variant="ghost" size="icon" onClick={p.onReset} aria-label="Reset view" title="Reset view (R)"><RotateCcw/></Button>
        <Button variant="ghost" size="icon" onClick={p.onLabels} aria-pressed={p.labels} aria-label="Show labels" title="Labels"><Tag className={p.labels?'text-primary':'opacity-40'}/></Button>
        <Button variant="ghost" size="icon" onClick={p.onLowFx} aria-pressed={p.lowFx} aria-label="Low effects mode" title={p.lowFx?'Low effects on':'Low effects off'}><Eye className={p.lowFx?'text-primary':'opacity-40'}/></Button>
      </div>
      <p className="hidden text-center font-mono text-[10px] text-muted-foreground md:block">Drag orbit · Scroll zoom · Right-drag pan · WASD/QE fly · Shift boost</p>
      <p className="text-center font-mono text-[10px] text-muted-foreground md:hidden">Drag orbit · Pinch zoom · Two-finger drag pan</p>
      <p className="text-center font-mono text-[9px] text-muted-foreground">Illustrative scale · Artistic visualization · Not real-time astronomy data</p>
    </footer>
  </div>;
}
export function ReturnToDeepSpace({onReturn}:{onReturn:()=>void}) {return <Button variant="outline" size="sm" className="fixed top-20 right-4 z-50" onClick={onReturn}><ArrowLeft/>Deep Space</Button>;}
