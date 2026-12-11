import { useFrame } from "@react-three/fiber";
import type { SimState } from "../lib/sim";

/** Advances simulation time; runs before planets read it (registered first). */
export function SimClock({ sim }: { sim: SimState }) {
  useFrame((_, dt) => {
    if (!sim.paused) sim.time += Math.min(dt, 0.1) * sim.speed;
  });
  return null;
}
