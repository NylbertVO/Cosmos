import * as THREE from "three";
import type { CelestialBody } from "../data/solarSystem";

/** Mutable per-frame simulation state, shared outside React to avoid re-renders. */
export interface SimState {
  time: number;
  speed: number;
  paused: boolean;
  positions: Map<string, THREE.Vector3>;
}

export const createSim = (): SimState => ({ time: 0, speed: 1, paused: false, positions: new Map() });

/** Orbital position of a body at a given sim time (circular, illustrative orbits). */
export function orbitalPosition(body: CelestialBody, time: number, out: THREE.Vector3) {
  const { orbitRadius, orbitSeconds, startAngle } = body.scene;
  if (orbitRadius === 0 || orbitSeconds === 0) return out.set(0, 0, 0);
  const angle = startAngle + (time / orbitSeconds) * Math.PI * 2;
  return out.set(Math.cos(angle) * orbitRadius, 0, -Math.sin(angle) * orbitRadius);
}
