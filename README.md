<!-- COSMOS — Universe Explorer -->

<div align="center">

# COSMOS
### UNIVERSE EXPLORER

**EXPLORE THE UNKNOWN**

An immersive, interactive journey through deep space.

[**Visit the live experience →**](https://cosmos-universe-explorer-nylbertvo.vercel.app)

<br/>

![React](https://img.shields.io/badge/React-000000?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-000000?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-000000?style=flat-square&logo=vite&logoColor=white)
![TanStack](https://img.shields.io/badge/TanStack-000000?style=flat-square&logo=reactquery&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## About

**COSMOS — Universe Explorer** is an interactive 3D space experience built to make the vastness of the universe feel explorable. Travel through a procedurally created deep-space environment, discover extraordinary cosmic destinations, and switch into a secondary Solar System exploration mode.

Rather than a conventional astronomy website, COSMOS is designed as a cinematic, game-inspired universe explorer.

> A universe you don't just see, but explore.

## Explore

### Deep space

- Discover six deep-space destinations across five categories.
- Explore a procedural starfield, nebulae, galaxies, star clusters, a blue giant and a conceptual black hole.
- Select destinations to focus the camera and explore contextual information.
- Navigate freely through the environment with keyboard and mouse controls.

### Solar System

- Switch to a dedicated Solar System exploration mode.
- Explore the Sun and all eight planets.
- Select celestial bodies and move between destinations.
- Return to the deep-space experience whenever you want.

### Experience

- Interactive 3D camera navigation and free-flight movement.
- Responsive controls for desktop and touch-sized layouts.
- Destination information and navigation guidance.
- Adjustable ambient motion and visual-effects options.
- Reduced-motion support, labels and graceful WebGL fallback handling.

## Controls

| Action | Control |
| --- | --- |
| Orbit camera | Drag |
| Zoom | Mouse wheel / pinch |
| Pan camera | Right-drag / two-finger drag |
| Move | W / A / S / D |
| Change altitude | Q / E |
| Boost movement | Shift |
| Pause ambient motion | Space |
| Reset view | R |
| Change movement speed | [ / ] |
| Close current selection | Escape |
| Select Solar System body | 0–8 |

Controls may vary slightly by device; use the in-experience controls guide for the current control hints.

## Technology

- **React 19** — component-based interface
- **TypeScript** — typed application code
- **Three.js** — real-time 3D graphics
- **React Three Fiber** — declarative Three.js rendering
- **React Three Drei** — 3D helpers and controls
- **TanStack Start & Router** — application framework and routing
- **Tailwind CSS** — styling
- **Vite** — development and build tooling
- **Vitest** — automated tests

## Run locally

You'll need [Bun](https://bun.sh/) installed.

```bash
# Clone the repository
git clone https://github.com/NylbertVO/Cosmos.git

# Enter the project
cd Cosmos

# Install dependencies
bun install

# Start the development server
bun run dev
```

### Useful commands

```bash
bun run dev       # Start local development
bun run build     # Create a production build
bun run preview   # Preview the production build
bun run test      # Run tests
bun run lint      # Run ESLint
```

## Scientific note

COSMOS is an artistic, interactive visualization inspired by astronomy. Distances, object sizes and spatial layouts are illustrative. Nebulae, galaxy structures and the conceptual black hole are procedural visual representations, not observational or physically accurate simulations. The experience does not use live astronomy data.

## Project principles

- **Exploration first** — make discovery intuitive and engaging.
- **Immersive by design** — prioritize atmosphere, motion and spatial interaction.
- **Accessible interaction** — provide control guidance and reduced-motion options.
- **Honest science communication** — distinguish artistic visualization from scientific observation.
- **Performance awareness** — provide fallbacks for environments where WebGL is unavailable.

## Links

- **Live website:** https://cosmos-universe-explorer-nylbertvo.vercel.app
- **Source code:** https://github.com/NylbertVO/Cosmos

## License

No license has currently been specified for this repository. Unless a license is added, standard copyright restrictions apply.
