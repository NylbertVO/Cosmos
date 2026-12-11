/** Repeatable procedural distributions; no random or browser work at module scope. */
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}
export function galaxyParticles(count: number, seed: number, radius: number) {
  const random = seededRandom(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i=0;i<count;i++) {
    const r = Math.pow(random(), 0.65) * radius;
    const arm = i % 4;
    const spread = (random() - 0.5) * (0.24 + 0.5 * r / radius);
    const angle = arm * Math.PI / 2 + r / radius * 5.8 + spread;
    const core = r / radius < 0.17;
    const a = core ? random()*Math.PI*2 : angle;
    positions.set([Math.cos(a)*r, (random()-0.5)*(core ? 2 : 0.75), Math.sin(a)*r],i*3);
    // A dark gap follows each luminous arm: dust lanes emerge from the distribution.
    const dust = !core && spread > 0.02 && spread < 0.12;
    const light = dust ? 0.12 : 0.55 + random()*0.45;
    colors.set(core ? [light, light*0.79,light*0.47] : [light*0.57, light*0.78,light],i*3);
    sizes[i] = (core ? 0.32 : 0.16) + random()*0.3;
  }
  return {positions,colors,sizes};
}
export function flightAxes(keys: ReadonlySet<string>) {
  return {forward: Number(keys.has("KeyW"))-Number(keys.has("KeyS")), right: Number(keys.has("KeyD"))-Number(keys.has("KeyA")), up: Number(keys.has("KeyE"))-Number(keys.has("KeyQ"))};
}
export const OVERVIEW_POSITION: [number,number,number] = [0,60,112];
export const FLIGHT_SPEED = 24;
