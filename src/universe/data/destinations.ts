export const CATEGORIES = ["Galaxies", "Nebulae", "Black Holes", "Star Clusters", "Stars"] as const;
export type Category = typeof CATEGORIES[number];
export interface Destination {
  id: string; name: string; category: Category; position: [number, number, number]; radius: number;
  kind: "galaxy" | "nebula" | "black-hole" | "cluster" | "star";
  subtitle: string; facts: string[]; visualization: string; source: { label: string; url: string };
}
const nasa = "https://science.nasa.gov/";
const messier = `${nasa}mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/`;
export const DESTINATIONS: Destination[] = [
  { id: "milky-way", name: "Milky Way", category: "Galaxies", position: [0,0,0], radius: 26, kind: "galaxy", subtitle: "Our home galaxy · barred spiral", facts: ["The Milky Way contains our Solar System and billions of other stars.", "A supermassive black hole, Sagittarius A*, lies at its center."], visualization: "An external, artistic view of a Milky-Way-like spiral. Arm shapes, star colors and dust lanes are procedural, not a measured map.", source: {label: "NASA · Galaxies", url: `${nasa}universe/galaxies/`} },
  { id: "andromeda", name: "Andromeda", category: "Galaxies", position: [-65,14,-38], radius: 18, kind: "galaxy", subtitle: "M31 · neighboring spiral galaxy", facts: ["Andromeda is approximately 2.5 million light-years from Earth.", "It is the nearest major galaxy to the Milky Way."], visualization: "A stylized spiral representation. Its size, orientation and distance relative to other destinations are compressed for exploration.", source: {label: "NASA · Messier 31", url: `${messier}messier-31/`} },
  { id: "orion", name: "Orion Nebula", category: "Nebulae", position: [58,8,-25], radius: 17, kind: "nebula", subtitle: "M42 · stellar nursery", facts: ["The Orion Nebula is a region where new stars are forming.", "It lies about 1,500 light-years from Earth in the constellation Orion."], visualization: "Layered procedural clouds suggest glowing gas and dark filaments. Colors and cloud structure are artistic, not telescope imagery.", source: {label: "NASA · Messier 42", url: `${messier}messier-42/`} },
  { id: "black-hole", name: "Black Hole", category: "Black Holes", position: [42,-4,42], radius: 7, kind: "black-hole", subtitle: "Accreting black hole · conceptual", facts: ["Beyond the event horizon, not even light can escape.", "Hot material orbiting some black holes can produce a bright accretion disk."], visualization: "A conceptual black hole, not a specific observed object. The bent halo is lensing-inspired, not a relativistic ray-tracing simulation.", source: {label: "NASA · Black holes", url: `${nasa}universe/black-holes/`} },
  { id: "pleiades", name: "Pleiades", category: "Star Clusters", position: [-44,4,38], radius: 10, kind: "cluster", subtitle: "M45 · open star cluster", facts: ["The Pleiades is an open cluster of young stars in Taurus.", "Its bright stars illuminate surrounding reflection nebulosity."], visualization: "Star positions and surrounding haze are illustrative, not an astrometric catalog.", source: {label: "NASA · Messier 45", url: `${messier}messier-45/`} },
  { id: "blue-star", name: "Blue Giant", category: "Stars", position: [7,20,-57], radius: 3, kind: "star", subtitle: "Hot massive star · conceptual", facts: ["Blue stars have hotter surfaces than red stars.", "Massive stars use their fuel quickly and have shorter lifetimes than lower-mass stars."], visualization: "A conceptual star with an exaggerated glow, not an identified star or live observation.", source: {label: "NASA · Stars", url: `${nasa}universe/stars/`} },
];
export const findDestination = (id: string | null) => DESTINATIONS.find(d => d.id === id);
export const SPEED_STEPS = [0.25, 0.5, 1, 2, 5, 10, 25] as const;
export const NAVIGATION_SPEEDS = [0.5, 1, 2, 4] as const;
