import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { createRingTexture } from "../lib/textures";

export function Rings({ inner, outer }: { inner: number; outer: number }) {
  const geometry = useMemo(() => {
    const g = new THREE.RingGeometry(inner, outer, 128, 1);
    const pos = g.attributes["position"];
    const uv = g.attributes["uv"];
    if (pos && uv) {
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
      }
    }
    return g;
  }, [inner, outer]);
  const map = useMemo(() => createRingTexture(), []);
  useEffect(() => () => { geometry.dispose(); map.dispose(); }, [geometry, map]);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
      <meshStandardMaterial map={map} transparent side={THREE.DoubleSide} depthWrite={false} roughness={1} />
    </mesh>
  );
}
