import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
interface Props { ready:boolean; leaving:boolean; onEnter:()=>void; solar?:boolean }
export function Intro({ready,leaving,onEnter,solar=false}:Props) {
  return <section className={`intro-overlay fixed inset-0 z-40 flex flex-col justify-between p-6 md:p-12 ${leaving?'is-leaving':''}`} aria-labelledby="intro-title">
    <header className="flex items-start justify-between gap-4"><div><p className="font-display text-3xl font-semibold text-foreground">COSMOS<span className="text-primary">.</span></p><p className="mt-1 font-mono text-[10px] text-muted-foreground uppercase">Universe Explorer</p></div><p className="hidden font-mono text-[10px] text-muted-foreground uppercase sm:block">{solar?'Our celestial neighborhood':'Beyond the familiar'}</p></header>
    <div className="mb-8 max-w-xl md:mb-10"><p className="font-mono text-[10px] text-primary uppercase">{solar?'01 / Solar System':'01 / Deep Space Expedition'}</p><h1 id="intro-title" className="mt-5 font-display text-4xl leading-none font-semibold text-foreground sm:text-7xl md:text-8xl">EXPLORE<br/>{solar?'THE SOLAR SYSTEM':'DEEP SPACE'}</h1><p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{solar?'Journey through our celestial neighborhood.':'Across spiral arms, stellar nurseries and the edge of darkness.'}</p><Button variant="outline" size="lg" onClick={onEnter} disabled={!ready||leaving} className="btn-enter mt-8 h-12 gap-6 font-mono text-xs uppercase">{ready?(solar?'Enter the Solar System':'Begin exploration'):'Preparing scene…'}<ArrowRight/></Button></div>
    <p className="font-mono text-[9px] text-muted-foreground">Illustrative scale · Artistic visualization · {solar?'Data: NASA':'Not real-time astronomy data'}</p>
  </section>;
}
