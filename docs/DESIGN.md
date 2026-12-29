# Physics Nutshell: design

A 3D, explorable map of physics, from the first day of high-school physics to the edge of
research, with the chemistry, maths and astronomy that touch it. You fly through it like the
level-select screen of a space platformer.

## Who it is for

Someone who took AP-level physics and chemistry and a year of college physics, then stopped,
and has since hit ideas (quantum, say) that assume courses they never took. Three questions:

1. **What is there?** The whole field on one screen, and how it connects.
2. **Where are my holes?** Things I forgot, and things I was never taught.
3. **What comes next?** The progression past the point where I stopped.

Every feature has to help answer one of them.

## The world

One continuous 3D space with semantic zoom. There are no page loads between levels.

| Level | You see | It represents |
|---|---|---|
| Universe | A string of 22 galaxies joined by glowing filaments | Courses, and which depend on which |
| Galaxy | A winding string of planets, first topic to last | The topics of one course, in learning order |
| Planet | One planet with moons, a 3D model and an info panel | A topic, its key concepts, a simulation, a quiz |

- Scroll or click to fly in, scroll out or press Esc to leave. The camera always flies, so you keep
  your sense of place. Reduced-motion users get cuts.
- A small ship marks where you are on the string.
- Each topic has a related 3D model beside it: a rocket for momentum, an orbital for hydrogen,
  a cloudy Venus for gases, asteroids for small bodies.
- Prerequisites from another galaxy appear as **wormholes**. Clicking one flies you there.
- Everything has a URL (`#/t/quantum-mechanics/hydrogen-atom`), so any place can be linked.

## The knowledge model

Each topic is `new` (never learned), `rusty` (learned once) or `solid`. From those marks and the
prerequisite graph we compute, with no server:

- **Gap**: a `new` topic that something you *have* studied depends on. The hidden holes.
- **Frontier**: a `new` topic whose prerequisites you have all met. What you can learn today.
- **Route to a goal**: pick any topic, get every unmet prerequisite in a valid learning order.

You set marks three ways: tick the courses you took (their topics become `rusty`, because taking a
course years ago is not the same as knowing it), take the quiz on a planet, or set one by hand.
On the map, solid planets shine, rusty ones are dim and dusty, new ones are ghostly, gaps pulse.
Progress lives in `localStorage`, with export and import as a file. No accounts, no tracking.

## Curriculum

Four tiers: **Foundations** (AP / high school), **Core** (first two college years),
**Advanced** (upper division), **Frontier** (senior electives and beginning graduate work).

Sources:

- **AP** Physics 1, 2, C and Chemistry unit structures.
- **UAA** (University of Alaska Anchorage). UAA states that it "currently does not offer a specific
  major in physics". The closest route is its
  [Interdisciplinary BS pathway in Physics and Mathematics](https://www.uaa.alaska.edu/academics/college-of-arts-and-sciences/departments/interdisciplinary-studies/bs-physics-and-math.cshtml),
  whose physics courses are PHYS 211, 212, 303, 311, 314, 320, 362, 381, 403, 413 and 456.
- **UAF** (University of Alaska Fairbanks), which does have a physics BS, fills in the rest. We used the
  [2015-16 catalog](https://www.uaf.edu/catalog/catalog_15-16/programs/physics.html) because the
  current one was unreachable (HTTP 503) at the time of writing. Check current requirements before
  using this to plan a degree.
- **Textbook order** for upper-division topics: Taylor, Griffiths, Schroeder, Hecht, Strogatz,
  Carroll & Ostlie and others, cross-checked against
  [Susan Rigetti's physics curriculum](https://www.susanrigetti.com/physics).

Which topics exist and how they depend on each other is our own editorial synthesis, not a copy of
any one syllabus. It lives in `src/data/curriculum.ts`, and tests keep the graph acyclic.

## Architecture

Static site: Vite, React, TypeScript, three.js through react-three-fiber, zustand, KaTeX. Hosted on
GitHub Pages, deployed by GitHub Actions on every push to `main` after typecheck, tests and build.

Models and planets are **procedural** (geometry and shaders, no downloaded meshes or textures).
That keeps the site small and avoids asset licences.

| Path | Owns | Contract |
|---|---|---|
| `src/data/` | Galaxies, topics, prerequisites | `types.ts`. Topic ids are permanent, since they are in URLs and saved progress |
| `src/lib/` | Pure logic: graph, knowledge, layout, routing, store | No React components or three.js scene code |
| `src/content/<galaxy>.ts` | Teaching text, equations, quizzes | Default export `GalaxyContent`, loaded on demand |
| `src/scene/` | The 3D world and camera | Reads route and store, navigates with `go()` |
| `src/art/<kind>.tsx` | One 3D model each | Default export component, fits a unit sphere, no lights or canvas |
| `src/sims/<id>/` | One simulation each | `meta.ts`, `model.ts` (pure, tested), `index.tsx` |
| `src/sims-kit/` | Controls, stage and chart helpers the sims share | No physics except the RK4 stepper |
| `src/ui/` | HUD, panels, quiz, onboarding, search, 2D map | DOM only |

Content, art and sims are discovered with `import.meta.glob`, so adding one means adding files
and never editing a shared registry. That is what lets features be built in parallel.

### Quality bars

- **Correct.** Physics lives in pure functions tested against known results (conserved energy,
  analytic solutions). Every quiz answer comes with its reason. If a sim simplifies, it says so.
- **Legible.** Labels readable at every level. Text never sits on a busy background without a panel.
- **Fast.** Instanced geometry, lazy sims and content, capped pixel ratio, and a low-quality mode. In high
  quality the map measures itself and gives up edge smoothing, then glow, if the machine cannot keep up.
- **Reachable.** Keyboard navigation, reduced motion, and a 2D outline of the whole map that works
  without WebGL. Status is never shown by colour alone.

## Simulations

Interactive, with sliders and live readouts, each built around one "what if".

- **Mechanics and waves**: projectile with drag, collisions, orbits, pendulum to chaos, coupled
  oscillators, wave interference, Lorenz attractor
- **Fields and light**: charges and field lines, induction, RLC circuit, lenses, double slit
- **Matter**: ideal gas, reaction kinetics, molecular shapes, Ising model, crystal and bands
- **Quantum**: wave packet and tunnelling, hydrogen orbitals, Bloch sphere, blackbody
- **Space**: HR diagram and stellar life, black-hole light bending, expanding universe, spacetime diagram

## Build plan (all three steps done, December 2026)

1. **Foundation** (sequential): this document, curriculum graph, contracts, working navigation, deploy.
2. **Features** (parallel, each on its own branch): world visuals; art; two simulation sets; learning
   UI; three content sets.
3. **Integration**: every branch is reviewed, then merged to `main` once checks pass.
   Each merge deploys.

## Later

Spaced-repetition review of rusty topics, a guided tour, sound, worked problems, community-made
sims, and an instructor view that maps a syllabus onto the graph.
