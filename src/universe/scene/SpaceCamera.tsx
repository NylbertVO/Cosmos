import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as Controls } from "three-stdlib";
import * as THREE from "three";
import { findDestination } from "../data/destinations";
import { flightAxes, FLIGHT_SPEED, OVERVIEW_POSITION } from "../lib/deepSpace";
interface Props { active: boolean; focusId: string | null; resetToken: number; speed: number; reducedMotion: boolean; onFreeFly: () => void }
export function SpaceCamera({active,focusId,resetToken,speed,reducedMotion,onFreeFly}: Props) {
  const controls = useRef<Controls>(null);
  const camera = useThree(s=>s.camera);
  const keys = useRef(new Set<string>());
  const tween = useRef(false);
  const lastReset = useRef(-1);
  const vectors = useRef({target:new THREE.Vector3(),goal:new THREE.Vector3(...OVERVIEW_POSITION),forward:new THREE.Vector3(),right:new THREE.Vector3(),move:new THREE.Vector3()});
  useEffect(()=>{
    if (!focusId && lastReset.current === resetToken) return;
    lastReset.current = resetToken;
    const destination = findDestination(focusId);
    const v=vectors.current;
    if (destination) {
      v.target.set(...destination.position);
      v.goal.copy(v.target).add(new THREE.Vector3(destination.radius*0.25,destination.radius*1.2,destination.radius*2.5));
    } else { v.target.set(0,0,0); v.goal.set(...OVERVIEW_POSITION); }
    tween.current=true;
  },[focusId,resetToken]);
  useEffect(()=>{
    if (!active) { keys.current.clear(); return; }
    const down=(e:KeyboardEvent)=>{
      if(document.querySelector('[role=dialog]'))return;
      if (e.target instanceof HTMLElement && (e.target.matches("input,textarea,select") || e.target.isContentEditable)) return;
      if (["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"].includes(e.code)) { e.preventDefault(); keys.current.add(e.code); }
    };
    const up=(e:KeyboardEvent)=>keys.current.delete(e.code);
    const blur=()=>keys.current.clear();
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    return ()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
  },[active]);
  useFrame((_,rawDelta)=>{
    const c=controls.current;if (!c) return;
    const v=vectors.current;const dt=Math.min(rawDelta,0.05);
    if(tween.current){ const k=reducedMotion?1:1-Math.exp(-dt*4);camera.position.lerp(v.goal,k);c.target.lerp(v.target,k);if(camera.position.distanceTo(v.goal)<0.1)tween.current=false; }
    const axes=flightAxes(keys.current);
    if(axes.forward||axes.right||axes.up){
      camera.getWorldDirection(v.forward);v.right.crossVectors(v.forward,camera.up).normalize();
      v.move.copy(v.forward).multiplyScalar(axes.forward).addScaledVector(v.right,axes.right);v.move.y+=axes.up;v.move.normalize().multiplyScalar(FLIGHT_SPEED*speed*dt*(keys.current.has("ShiftLeft")||keys.current.has("ShiftRight")?3:1));
      camera.position.add(v.move);c.target.add(v.move);tween.current=false;
      if(focusId)onFreeFly();
    }
    c.update();
  });
  return <OrbitControls ref={controls} makeDefault enabled={active} enableDamping={!reducedMotion} dampingFactor={0.08} minDistance={1} maxDistance={500} zoomSpeed={0.8} panSpeed={0.8} onStart={()=>{tween.current=false;}} />;
}
