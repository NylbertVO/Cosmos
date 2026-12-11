import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { PLANETS } from "../data/solarSystem";
import type { SimState } from "../lib/sim";
import { CameraRig, INTRO_CAMERA } from "./CameraRig";
import { OrbitPath } from "./OrbitPath";
import { Planet } from "./Planet";
import { SimClock } from "./SimClock";
import { Sun } from "./Sun";

export interface SceneProps {
  active: boolean;
  sim: SimState;
  selectedId: string | null;
  focusId: string | null;
  resetToken: number;
  lowFx: boolean;
  showLabels: boolean;
  showOrbits: boolean;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onFreeFly: () => void;
  onReady: () => void;
}

export default function SolarSystemScene(props: SceneProps) {
  const { sim, selectedId, lowFx, onSelect } = props;
  const textureSize = lowFx ? 256 : 512;
  return (
    <Canvas
      dpr={lowFx ? [1, 1] : [1, 1.75]}
      camera={{ position: INTRO_CAMERA.toArray(), fov: 50, near: 0.1, far: 3000 }}
      gl={{ antialias: !lowFx, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.setClearColor("#02030a");
        props.onReady();
      }}
      onPointerMissed={() => (document.body.style.cursor = "")}
    >
      <ambientLight intensity={0.07} color="#8fa2ff" />
      <Stars radius={400} depth={120} count={lowFx ? 2500 : 7000} factor={5} saturation={0.15} fade speed={props.reducedMotion ? 0 : 0.4} />
      <SimClock sim={sim} />
      <Sun textureSize={textureSize} onSelect={onSelect} />
      {PLANETS.map((p) => (
        <group key={p.id}>
          {props.showOrbits && <OrbitPath radius={p.scene.orbitRadius} highlighted={selectedId === p.id} />}
          <Planet
            body={p}
            sim={sim}
            selected={selectedId === p.id}
            showLabel={props.showLabels}
            textureSize={textureSize}
            effects={!lowFx}
            onSelect={onSelect}
          />
        </group>
      ))}
      <CameraRig active={props.active} sim={sim} focusId={props.focusId} resetToken={props.resetToken} reducedMotion={props.reducedMotion} onFreeFly={props.onFreeFly} />
    </Canvas>
  );
}
