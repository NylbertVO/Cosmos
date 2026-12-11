import type { TextureSpec } from "../lib/textures";

export interface Source {
  label: string;
  url: string;
}

export interface CelestialBody {
  id: string;
  name: string;
  type: string;
  /** Illustrative scene values — NOT to scale. */
  scene: {
    radius: number;
    orbitRadius: number;
    /** Seconds per orbit at 1× speed (compressed from the real period). */
    orbitSeconds: number;
    tiltDeg: number;
    spinSpeed: number;
    startAngle: number;
    texture: TextureSpec;
    rings?: { inner: number; outer: number };
    atmosphere?: string;
  };
  facts: {
    diameter: string;
    distance: string;
    orbitalPeriod: string;
    highlights: string[];
  };
  sources: Source[];
}

const FACT_SHEET: Source = {
  label: "NASA Planetary Fact Sheet",
  url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
};
const nasa = (slug: string, name: string): Source => ({
  label: `NASA Science — ${name}`,
  url: `https://science.nasa.gov/${slug}/`,
});

/** Compress real orbital periods so outer planets still visibly move. Earth = 24s. */
const orbit = (days: number) => 24 * Math.sqrt(days / 365.25);

export const SUN: CelestialBody = {
  id: "sun",
  name: "Sun",
  type: "G-type main-sequence star (G2V)",
  scene: {
    radius: 4,
    orbitRadius: 0,
    orbitSeconds: 0,
    tiltDeg: 7.25,
    spinSpeed: 0.03,
    startAngle: 0,
    texture: { kind: "sun", palette: ["#7a1c00", "#e0560b", "#ffb347", "#fff1c1"], seed: 1 },
  },
  facts: {
    diameter: "≈1.39 million km",
    distance: "Centre of the Solar System",
    orbitalPeriod: "≈230 million years around the Milky Way",
    highlights: [
      "The Sun contains about 99.8% of the total mass of the Solar System.",
      "Sunlight takes about 8 minutes 20 seconds to reach Earth.",
    ],
  },
  sources: [nasa("sun", "Sun")],
};

export const PLANETS: CelestialBody[] = [
  {
    id: "mercury",
    name: "Mercury",
    type: "Terrestrial planet",
    scene: {
      radius: 0.45, orbitRadius: 8, orbitSeconds: orbit(88), tiltDeg: 0.03, spinSpeed: 0.1, startAngle: 0.4,
      texture: { kind: "rocky", palette: ["#3d3a38", "#6e6862", "#9c958d", "#c8c1b8"], seed: 11 },
    },
    facts: {
      diameter: "4,879 km",
      distance: "57.9 million km (0.39 AU)",
      orbitalPeriod: "88 Earth days",
      highlights: [
        "Mercury is the smallest planet in the Solar System.",
        "One solar day (sunrise to sunrise) on Mercury lasts 176 Earth days.",
      ],
    },
    sources: [FACT_SHEET, nasa("mercury", "Mercury")],
  },
  {
    id: "venus",
    name: "Venus",
    type: "Terrestrial planet",
    scene: {
      radius: 0.85, orbitRadius: 11.5, orbitSeconds: orbit(224.7), tiltDeg: 177.4, spinSpeed: -0.03, startAngle: 2.1,
      texture: { kind: "gas", palette: ["#8a5a24", "#c99a55", "#e8c98c", "#f4e2b8"], seed: 23, bands: 3, turbulence: 2.2 },
      atmosphere: "#ffd59a",
    },
    facts: {
      diameter: "12,104 km",
      distance: "108.2 million km (0.72 AU)",
      orbitalPeriod: "224.7 Earth days",
      highlights: [
        "Venus is the hottest planet, with surface temperatures around 465 °C.",
        "It spins backwards (retrograde) compared with most planets.",
      ],
    },
    sources: [FACT_SHEET, nasa("venus", "Venus")],
  },
  {
    id: "earth",
    name: "Earth",
    type: "Terrestrial planet",
    scene: {
      radius: 0.9, orbitRadius: 15, orbitSeconds: orbit(365.25), tiltDeg: 23.4, spinSpeed: 0.4, startAngle: 4.0,
      texture: { kind: "earth", palette: ["#0b2a5c", "#1d5aa8", "#3f6b2f", "#8c7a4a"], seed: 37 },
      atmosphere: "#5fa8ff",
    },
    facts: {
      diameter: "12,756 km",
      distance: "149.6 million km (1 AU)",
      orbitalPeriod: "365.25 days",
      highlights: [
        "Earth is the only place in the universe known to host life.",
        "About 71% of Earth's surface is covered by water.",
      ],
    },
    sources: [FACT_SHEET, nasa("earth", "Earth")],
  },
  {
    id: "mars",
    name: "Mars",
    type: "Terrestrial planet",
    scene: {
      radius: 0.62, orbitRadius: 19, orbitSeconds: orbit(687), tiltDeg: 25.2, spinSpeed: 0.38, startAngle: 5.3,
      texture: { kind: "rocky", palette: ["#4a1a0c", "#8f3b1b", "#c1602f", "#e0a274"], seed: 41, polarCaps: true },
    },
    facts: {
      diameter: "6,792 km",
      distance: "227.9 million km (1.52 AU)",
      orbitalPeriod: "687 Earth days",
      highlights: [
        "Mars hosts Olympus Mons, the largest volcano in the Solar System.",
        "It has two small moons, Phobos and Deimos.",
      ],
    },
    sources: [FACT_SHEET, nasa("mars", "Mars")],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    type: "Gas giant",
    scene: {
      radius: 2.5, orbitRadius: 27, orbitSeconds: orbit(4331), tiltDeg: 3.1, spinSpeed: 0.9, startAngle: 1.2,
      texture: { kind: "gas", palette: ["#5b3a26", "#a7714a", "#d9b48a", "#f1e3cc"], seed: 53, bands: 14, turbulence: 0.9, spot: true },
    },
    facts: {
      diameter: "142,984 km",
      distance: "778.5 million km (5.2 AU)",
      orbitalPeriod: "11.86 Earth years",
      highlights: [
        "Jupiter is the largest planet — more than twice as massive as all other planets combined.",
        "The Great Red Spot is a giant storm larger than Earth.",
      ],
    },
    sources: [FACT_SHEET, nasa("jupiter", "Jupiter")],
  },
  {
    id: "saturn",
    name: "Saturn",
    type: "Gas giant",
    scene: {
      radius: 2.1, orbitRadius: 36, orbitSeconds: orbit(10747), tiltDeg: 26.7, spinSpeed: 0.85, startAngle: 3.3,
      texture: { kind: "gas", palette: ["#6b5434", "#b39466", "#dcc493", "#f2e6c4"], seed: 67, bands: 10, turbulence: 0.5 },
      rings: { inner: 2.6, outer: 4.8 },
    },
    facts: {
      diameter: "120,536 km",
      distance: "1.43 billion km (9.5 AU)",
      orbitalPeriod: "29.4 Earth years",
      highlights: [
        "Saturn's rings are made mostly of chunks of water ice and rock.",
        "Saturn is the least dense planet — less dense than water.",
      ],
    },
    sources: [FACT_SHEET, nasa("saturn", "Saturn")],
  },
  {
    id: "uranus",
    name: "Uranus",
    type: "Ice giant",
    scene: {
      radius: 1.5, orbitRadius: 45, orbitSeconds: orbit(30589), tiltDeg: 97.8, spinSpeed: -0.55, startAngle: 0.2,
      texture: { kind: "gas", palette: ["#5c9aa6", "#86c3cc", "#a9dde0", "#c9eef0"], seed: 71, bands: 5, turbulence: 0.25 },
      atmosphere: "#9be7ef",
    },
    facts: {
      diameter: "51,118 km",
      distance: "2.87 billion km (19.2 AU)",
      orbitalPeriod: "84 Earth years",
      highlights: [
        "Uranus is tilted about 98°, so it essentially orbits the Sun on its side.",
        "It was the first planet discovered with a telescope, by William Herschel in 1781.",
      ],
    },
    sources: [FACT_SHEET, nasa("uranus", "Uranus")],
  },
  {
    id: "neptune",
    name: "Neptune",
    type: "Ice giant",
    scene: {
      radius: 1.45, orbitRadius: 53, orbitSeconds: orbit(59800), tiltDeg: 28.3, spinSpeed: 0.6, startAngle: 4.6,
      texture: { kind: "gas", palette: ["#1a2f7a", "#2f55b8", "#4f7fe0", "#8fb4f5"], seed: 89, bands: 6, turbulence: 0.7 },
      atmosphere: "#5b8bff",
    },
    facts: {
      diameter: "49,528 km",
      distance: "4.5 billion km (30.1 AU)",
      orbitalPeriod: "164.8 Earth years",
      highlights: [
        "Neptune was the first planet located through mathematical prediction, in 1846.",
        "It has the strongest winds measured in the Solar System, exceeding 2,000 km/h.",
      ],
    },
    sources: [FACT_SHEET, nasa("neptune", "Neptune")],
  },
];

export const ALL_BODIES: CelestialBody[] = [SUN, ...PLANETS];

export const findBody = (id: string | null) => ALL_BODIES.find((b) => b.id === id) ?? null;
