import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { findBody } from "../data/solarSystem";
import type { SimState } from "../lib/sim";

export const DEFAULT_CAMERA = new THREE.Vector3(0, 38, 72);
export const INTRO_CAMERA = new THREE.Vector3(30, 140, 300);

interface Props {
  active: boolean;
  sim: SimState;
  focusId: string | null;
  /** Increment to fly back to the overview. */
  resetToken: number;
  reducedMotion: boolean;
  onFreeFly: () => void;
}

const FLY_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE", "ShiftLeft", "ShiftRight"]);

export function CameraRig({ active, sim, focusId, resetToken, reducedMotion, onFreeFly }: Props) {
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((s) => s.camera);
  const mode = useRef<"idle" | "toBody" | "toOverview" | "follow">("idle");
  const offset = useRef(new THREE.Vector3());
  const lastFocus = useRef(new THREE.Vector3());
  const keys = useRef(new Set<string>());
  const tmp = useRef({ target: new THREE.Vector3(), cam: new THREE.Vector3(), fwd: new THREE.Vector3(), right: new THREE.Vector3() });

  // Fly to a selected body
  useEffect(() => {
    if (!focusId) return;
    const body = findBody(focusId);
    const p = sim.positions.get(focusId) ?? new THREE.Vector3();
    if (!body) return;
    const dist = body.scene.radius * (body.scene.rings ? 5.5 : 4.2) + 2.5;
    // Approach from the sunward side so the lit hemisphere faces the camera.
    const toSun = p.lengthSq() > 0 ? p.clone().negate().setY(0).normalize() : new THREE.Vector3(0, 0, 1);
    const side = new THREE.Vector3(-toSun.z, 0, toSun.x);
    offset.current.copy(toSun.multiplyScalar(0.75).add(side.multiplyScalar(0.55)).add(new THREE.Vector3(0, 0.38, 0)).normalize().multiplyScalar(dist));
    lastFocus.current.copy(p);
    mode.current = "toBody";
  }, [focusId, sim]);

  useEffect(() => {
    if (resetToken > 0) mode.current = "toOverview";
  }, [resetToken]);

  useEffect(() => {
    if(!active){keys.current.clear();return;}
    const down = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (FLY_KEYS.has(e.code)) {e.preventDefault();keys.current.add(e.code);}
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [active]);

  useFrame((_, rawDt) => {
    const c = controls.current;
    if (!c) return;
    const dt = Math.min(rawDt, 0.05);
    const k = reducedMotion ? 1 : 1 - Math.exp(-dt * 2.6);
    const t = tmp.current;

    if (focusId && (mode.current === "toBody" || mode.current === "follow")) {
      const p = sim.positions.get(focusId);
      if (p) {
        if (mode.current === "toBody") {
          t.cam.copy(p).add(offset.current);
          c.target.lerp(p, k);
          camera.position.lerp(t.cam, k);
          if (c.target.distanceTo(p) < 0.02 && camera.position.distanceTo(t.cam) < 0.05) mode.current = "follow";
        } else {
          t.target.copy(p).sub(lastFocus.current);
          c.target.add(t.target);
          camera.position.add(t.target);
        }
        lastFocus.current.copy(p);
      }
    } else if (mode.current === "toOverview") {
      t.target.set(0, 0, 0);
      c.target.lerp(t.target, k);
      camera.position.lerp(DEFAULT_CAMERA, k);
      if (camera.position.distanceTo(DEFAULT_CAMERA) < 0.1) mode.current = "idle";
    }

    // Spacecraft-style free flight
    const held = keys.current;
    if (held.size > 0) {
      const boost = held.has("ShiftLeft") || held.has("ShiftRight") ? 3 : 1;
      const speed = 18 * boost * dt;
      camera.getWorldDirection(t.fwd);
      t.right.crossVectors(t.fwd, camera.up).normalize();
      t.cam.set(0, 0, 0);
      if (held.has("KeyW")) t.cam.add(t.fwd);
      if (held.has("KeyS")) t.cam.sub(t.fwd);
      if (held.has("KeyD")) t.cam.add(t.right);
      if (held.has("KeyA")) t.cam.sub(t.right);
      if (held.has("KeyE")) t.cam.y += 1;
      if (held.has("KeyQ")) t.cam.y -= 1;
      if (t.cam.lengthSq() > 0) {
        t.cam.normalize().multiplyScalar(speed);
        camera.position.add(t.cam);
        c.target.add(t.cam);
        if (mode.current !== "idle") {
          mode.current = "idle";
          onFreeFly();
        }
      }
    }
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enabled={active}
      enableDamping={!reducedMotion}
      dampingFactor={0.08}
      minDistance={1.2}
      maxDistance={260}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
      panSpeed={0.8}
      onStart={() => {
        if (mode.current === "toBody") mode.current = "follow";
        if (mode.current === "toOverview") mode.current = "idle";
      }}
    />
  );
}
