import * as THREE from "three";

export interface TextureSpec {
  kind: "rocky" | "gas" | "earth" | "sun";
  palette: string[];
  seed: number;
  bands?: number;
  turbulence?: number;
  spot?: boolean;
  polarCaps?: boolean;
}

function hash(x: number, y: number, z: number, seed: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(seed, 2654435761);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const fade = (t: number) => t * t * (3 - 2 * t);

function noise3(x: number, y: number, z: number, seed: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz, seed);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), xf), l(c(0, 1, 0), c(1, 1, 0), xf), yf),
    l(l(c(0, 0, 1), c(1, 0, 1), xf), l(c(0, 1, 1), c(1, 1, 1), xf), yf),
    zf,
  );
}

function fbm(x: number, y: number, z: number, seed: number, octaves = 5) {
  let sum = 0, amp = 0.5, freq = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3(x * freq, y * freq, z * freq, seed + i * 17);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

function parse(hex: string): [number, number, number] {
  const c = new THREE.Color(hex);
  return [c.r * 255, c.g * 255, c.b * 255];
}

function ramp(palette: [number, number, number][], t: number): [number, number, number] {
  const clamped = Math.min(0.9999, Math.max(0, t));
  const scaled = clamped * (palette.length - 1);
  const i = Math.floor(scaled);
  const f = scaled - i;
  const a = palette[i] ?? [0, 0, 0];
  const b = palette[i + 1] ?? a;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

/** Seamless equirectangular procedural planet texture (sampled on the sphere). */
export function createPlanetTexture(spec: TextureSpec, width = 512): THREE.Texture {
  const height = width / 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const img = ctx.createImageData(width, height);
  const pal = spec.palette.map(parse);
  const s = spec.seed;
  const octaves = width > 300 ? 5 : 4;

  for (let y = 0; y < height; y++) {
    const lat = (0.5 - y / height) * Math.PI;
    const cl = Math.cos(lat), sl = Math.sin(lat);
    for (let x = 0; x < width; x++) {
      const lon = (x / width) * Math.PI * 2;
      const px = cl * Math.cos(lon), py = sl, pz = cl * Math.sin(lon);
      let rgb: [number, number, number];

      if (spec.kind === "gas") {
        const turb = spec.turbulence ?? 1;
        const warp = fbm(px * 3, py * 3, pz * 3, s, octaves) - 0.5;
        const band = Math.sin(lat * (spec.bands ?? 8) + warp * turb * 6);
        let t = 0.5 + band * 0.35 + (fbm(px * 8, py * 20, pz * 8, s + 5, 3) - 0.5) * 0.3;
        if (spec.spot) {
          const dLat = lat + 0.38, dLon = Math.atan2(Math.sin(lon - 1.2), Math.cos(lon - 1.2));
          const d = Math.sqrt((dLon / 0.32) ** 2 + (dLat / 0.14) ** 2);
          if (d < 1) {
            const k = (1 - d) ** 0.6;
            const base = ramp(pal, t);
            rgb = [base[0] + (190 - base[0]) * k, base[1] + (85 - base[1]) * k, base[2] + (55 - base[2]) * k];
            img.data.set([rgb[0], rgb[1], rgb[2], 255], (y * width + x) * 4);
            continue;
          }
        }
        t = Math.min(1, Math.max(0, t));
        rgb = ramp(pal, t);
      } else if (spec.kind === "earth") {
        const n = fbm(px * 2.2, py * 2.2, pz * 2.2, s, octaves);
        const ocean0 = pal[0] ?? [0, 0, 80], ocean1 = pal[1] ?? [0, 0, 160];
        const land0 = pal[2] ?? [40, 90, 40], land1 = pal[3] ?? [140, 120, 80];
        if (n > 0.53) {
          const m = fbm(px * 6, py * 6, pz * 6, s + 9, 4);
          const t = Math.min(1, (n - 0.53) * 4 + m * 0.4);
          rgb = [land0[0] + (land1[0] - land0[0]) * t, land0[1] + (land1[1] - land0[1]) * t, land0[2] + (land1[2] - land0[2]) * t];
        } else {
          const t = Math.max(0, (n - 0.3) / 0.23);
          rgb = [ocean0[0] + (ocean1[0] - ocean0[0]) * t, ocean0[1] + (ocean1[1] - ocean0[1]) * t, ocean0[2] + (ocean1[2] - ocean0[2]) * t];
        }
        const clouds = fbm(px * 4 + 10, py * 7, pz * 4, s + 31, 4);
        const cloud = Math.max(0, (clouds - 0.55) * 2.6);
        if (Math.abs(lat) > 1.22) rgb = [235, 242, 250];
        rgb = [rgb[0] + (255 - rgb[0]) * cloud, rgb[1] + (255 - rgb[1]) * cloud, rgb[2] + (255 - rgb[2]) * cloud];
      } else if (spec.kind === "sun") {
        const n = fbm(px * 6, py * 6, pz * 6, s, octaves);
        rgb = ramp(pal, 0.45 + n * 0.6);
      } else {
        const n = fbm(px * 3, py * 3, pz * 3, s, octaves);
        const d = fbm(px * 12, py * 12, pz * 12, s + 3, 3);
        rgb = ramp(pal, n * 0.8 + d * 0.35 - 0.1);
        if (spec.polarCaps && Math.abs(lat) > 1.3) rgb = [240, 232, 225];
      }
      img.data.set([rgb[0], rgb[1], rgb[2], 255], (y * width + x) * 4);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createRingTexture(): THREE.Texture {
  const w = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = 4;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  for (let x = 0; x < w; x++) {
    const t = x / w;
    const n = fbm(t * 40, 0.5, 0.5, 7, 4);
    let a = 0.25 + n * 0.75;
    if (t > 0.62 && t < 0.67) a *= 0.08; // Cassini-like division
    if (t < 0.05 || t > 0.97) a *= 0.3;
    const c = 190 + n * 50;
    ctx.fillStyle = `rgba(${c},${c * 0.9},${c * 0.74},${a})`;
    ctx.fillRect(x, 0, 1, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowTexture(inner: string, outer: string): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, outer);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
