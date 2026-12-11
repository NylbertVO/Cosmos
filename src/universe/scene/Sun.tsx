import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { SUN } from "../data/solarSystem";
import { createGlowTexture, createPlanetTexture } from "../lib/textures";

interface Props {
  textureSize: number;
  onSelect: (id: string) => void;
}

export function Sun({ textureSize, onSelect }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const map = useMemo(() => createPlanetTexture(SUN.scene.texture, textureSize), [textureSize]);
  const glow = useMemo(() => createGlowTexture("rgba(255,236,190,1)", "rgba(255,140,40,0.35)"), []);
  const corona = useMemo(() => createGlowTexture("rgba(255,200,120,0.5)", "rgba(120,80,255,0.06)"), []);
  useEffect(() => () => { map.dispose(); glow.dispose(); corona.dispose(); }, [map, glow, corona]);

  useFrame((_, dt) => {
    if (mesh.current) mesh.current.rotation.y += dt * SUN.scene.spinSpeed;
  });

  const r = SUN.scene.radius;
  return (
    <group>
      <mesh
        ref={mesh}
        onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect("sun"); }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <sphereGeometry args={[r, 64, 32]} />
        <meshBasicMaterial map={map} toneMapped={false} />
      </mesh>
      <sprite scale={[r * 4.2, r * 4.2, 1]}>
        <spriteMaterial map={glow} blending={THREE.AdditiveBlending} depthWrite={false} transparent toneMapped={false} />
      </sprite>
      <sprite scale={[r * 11, r * 11, 1]}>
        <spriteMaterial map={corona} blending={THREE.AdditiveBlending} depthWrite={false} transparent opacity={0.6} toneMapped={false} />
      </sprite>
      <pointLight intensity={3.2} decay={0} color="#fff3e0" />
    </group>
  );
}
