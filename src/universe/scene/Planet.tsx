import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CelestialBody } from "../data/solarSystem";
import { orbitalPosition, type SimState } from "../lib/sim";
import { createPlanetTexture } from "../lib/textures";
import { Atmosphere } from "./Atmosphere";
import { Rings } from "./Rings";

interface Props {
  body: CelestialBody;
  sim: SimState;
  selected: boolean;
  showLabel: boolean;
  textureSize: number;
  effects: boolean;
  onSelect: (id: string) => void;
}

export function Planet({ body, sim, selected, showLabel, textureSize, effects, onSelect }: Props) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Mesh>(null);
  const map = useMemo(() => createPlanetTexture(body.scene.texture, textureSize), [body, textureSize]);
  useEffect(() => () => map.dispose(), [map]);

  const { radius, tiltDeg, spinSpeed, rings, atmosphere } = body.scene;

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    orbitalPosition(body, sim.time, g.position);
    const stored = sim.positions.get(body.id);
    if (stored) stored.copy(g.position);
    else sim.positions.set(body.id, g.position.clone());
    if (spin.current && !sim.paused) spin.current.rotation.y += dt * spinSpeed * Math.min(sim.speed, 5);
  });

  const select = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(body.id);
  };

  return (
    <group ref={group}>
      <group rotation={[0, 0, THREE.MathUtils.degToRad(tiltDeg)]}>
        <mesh
          ref={spin}
          onClick={select}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <sphereGeometry args={[radius, 64, 32]} />
          <meshStandardMaterial map={map} roughness={0.95} metalness={0} />
        </mesh>
        {/* Generous invisible hit-area so small planets are easy to tap */}
        <mesh onClick={select} visible={false}>
          <sphereGeometry args={[Math.max(radius * 1.6, 1.2), 12, 8]} />
        </mesh>
        {atmosphere && effects && <Atmosphere radius={radius} color={atmosphere} />}
        {rings && <Rings inner={rings.inner} outer={rings.outer} />}
      </group>
      {showLabel && (
        <Html position={[0, radius + 0.9, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <span className={`planet-label ${selected ? "is-active" : ""}`}>{body.name}</span>
        </Html>
      )}
    </group>
  );
}
