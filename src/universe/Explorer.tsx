import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { findDestination, NAVIGATION_SPEEDS } from "./data/destinations";
import { DeepSpaceHUD, ReturnToDeepSpace } from "./ui/DeepSpaceHUD";
import { Intro } from "./ui/Intro";
import { SceneErrorBoundary, SceneLoading, SceneUnavailable } from "./ui/SceneErrorBoundary";
const DeepSpaceScene=lazy(()=>import("./scene/DeepSpaceScene"));
const SolarExplorer=lazy(()=>import("./SolarExplorer").then(m=>({default:m.SolarExplorer})));
function hasWebGL(){try{const canvas=document.createElement('canvas');const context=canvas.getContext('webgl2')??canvas.getContext('webgl');if(!context)return false;context.getExtension('WEBGL_lose_context')?.loseContext();return true;}catch{return false;}}
export function Explorer(){
  const [webgl,setWebgl]=useState<boolean|null>(null);
  const [reducedMotion,setReducedMotion]=useState(false);
  const [solar,setSolar]=useState(false);
  const [ready,setReady]=useState(false);
  const [loadFailed,setLoadFailed]=useState(false);
  const [entered,setEntered]=useState(false);
  const [leaving,setLeaving]=useState(false);
  const [selected,setSelected]=useState<string|null>(null);
  const [focus,setFocus]=useState<string|null>(null);
  const [resetToken,setResetToken]=useState(0);
  const [paused,setPaused]=useState(false);
  const [speedIndex,setSpeedIndex]=useState(1);
  const [labels,setLabels]=useState(true);
  const [lowFx,setLowFx]=useState(false);
  useEffect(()=>{setWebgl(hasWebGL());const media=window.matchMedia('(prefers-reduced-motion: reduce)');setReducedMotion(media.matches);setPaused(media.matches);setLowFx(window.innerWidth<768);const change=()=>{setReducedMotion(media.matches);if(media.matches)setPaused(true);};media.addEventListener('change',change);return()=>media.removeEventListener('change',change);},[]);
  useEffect(()=>{if(!leaving)return;const timer=window.setTimeout(()=>setEntered(true),reducedMotion?0:750);return()=>window.clearTimeout(timer);},[leaving,reducedMotion]);
  useEffect(()=>{if(webgl!==true||ready||solar)return;const timer=window.setTimeout(()=>setLoadFailed(true),60000);return()=>window.clearTimeout(timer);},[webgl,ready,solar]);
  const select=useCallback((id:string)=>{setSelected(id);setFocus(id);setResetToken(v=>v+1);},[]);
  const reset=useCallback(()=>{setSelected(null);setFocus(null);setResetToken(v=>v+1);},[]);
  const freeFly=useCallback(()=>setFocus(null),[]);
  const onReady=useCallback(()=>setReady(true),[]);
  useEffect(()=>{
    if(!entered||solar)return;
    const key=(e:KeyboardEvent)=>{if(document.querySelector('[role=dialog]'))return;if(e.target instanceof HTMLElement&&(e.target.matches('input,textarea,select')||e.target.isContentEditable))return;if(e.code==='Space'){if(e.target instanceof HTMLButtonElement)return;e.preventDefault();setPaused(v=>!v);}else if(e.code==='KeyR')reset();else if(e.code==='Escape'){setSelected(null);setFocus(null);}else if(e.key==='[')setSpeedIndex(v=>Math.max(0,v-1));else if(e.key===']')setSpeedIndex(v=>Math.min(NAVIGATION_SPEEDS.length-1,v+1));};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
  },[entered,solar,reset]);
  if(webgl===false||loadFailed)return <SceneUnavailable/>;
  if(solar)return <SceneErrorBoundary><Suspense fallback={<SceneLoading/>}><SolarExplorer/><ReturnToDeepSpace onReturn={()=>{setSolar(false);setReady(false);reset();}}/></Suspense></SceneErrorBoundary>;
  return <main className="fixed inset-0 overflow-hidden bg-background" data-scene-ready={ready?'true':undefined}>
    <div className="absolute inset-0" role="application" aria-label="Interactive deep space. Drag to orbit, pinch or scroll to zoom, right-drag or two-finger drag to pan. W A S D to fly, Q E to rise and descend, Shift to boost.">
      <SceneErrorBoundary><Suspense fallback={<SceneLoading/>}>{webgl&&<DeepSpaceScene active={entered} focusId={focus} selectedId={selected} resetToken={resetToken} speed={NAVIGATION_SPEEDS[speedIndex]??1} paused={paused} lowFx={lowFx} labels={labels&&entered} reducedMotion={reducedMotion} onSelect={select} onFreeFly={freeFly} onReady={onReady}/>}</Suspense></SceneErrorBoundary>
    </div>
    {!entered&&<Intro ready={ready} leaving={leaving} onEnter={()=>{setLeaving(true);setResetToken(v=>v+1);}}/>}
    {entered&&<DeepSpaceHUD body={findDestination(selected)} paused={paused} lowFx={lowFx} labels={labels} speedIndex={speedIndex} onSelect={select} onClose={()=>{setSelected(null);setFocus(null);}} onReset={reset} onPause={()=>setPaused(v=>!v)} onLabels={()=>setLabels(v=>!v)} onLowFx={()=>setLowFx(v=>!v)} onSpeed={setSpeedIndex} onSolar={()=>setSolar(true)}/>}
  </main>;
}
