import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { orbitalPosition } from "../universe/lib/sim";
import { PLANETS, SUN } from "../universe/data/solarSystem";

describe("orbitalPosition", () => {
  it("keeps the Sun at the origin", () => {
    expect(orbitalPosition(SUN, 100, new THREE.Vector3()).length()).toBe(0);
  });
  it("returns to the start after one full orbit", () => {
    const earth = PLANETS.find((p) => p.id === "earth");
    if (!earth) throw new Error("missing earth");
    const a = orbitalPosition(earth, 0, new THREE.Vector3());
    const b = orbitalPosition(earth, earth.scene.orbitSeconds, new THREE.Vector3());
    expect(a.distanceTo(b)).toBeLessThan(1e-6);
    expect(a.length()).toBeCloseTo(earth.scene.orbitRadius);
  });
  it("orders planets so inner ones orbit faster", () => {
    const secs = PLANETS.map((p) => p.scene.orbitSeconds);
    expect([...secs].sort((x, y) => x - y)).toEqual(secs);
  });
});
