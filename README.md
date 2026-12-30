<img src="assets/icon.svg" width="64" height="64" alt="">

# Physics Nutshell

**[Open the map →](https://guitarmusashi616.github.io/physics-nutshell/)**

A 3D map of physics you can fly through, from high school to the edge of research, along with the
chemistry, maths and astronomy that connect to it. Courses are galaxies, topics are planets, key
ideas are moons.

![The whole map: 22 galaxies on one glowing string, with a route to a goal marked in gold](docs/map.png)

On a touchscreen, drag with one finger to pan and pinch with two to zoom. Tap a galaxy or
planet to visit it, or pinch inward to back out. **Reset view** recenters the current map.

Use it to:

- **See the whole field** and how 198 topics in 22 subjects depend on each other.
- **Find your gaps.** Mark the courses you took and it shows what you missed underneath them.
- **See what comes next**, or pick a goal and get the shortest route there.

Every topic has a short lesson, a quiz and a 3D model, and there are 25 simulations to play with.
Open a planet’s **Video** tab for a YouTube lesson or a short list of lessons. Use the speed menu
below the player for up to 2× playback. Only the Video tab loads YouTube and requires an internet connection.
Your progress stays in your browser.

| Inside a galaxy | On a planet |
|---|---|
| ![The planets of Mechanics, each ringed by how well it is known](docs/galaxy.png) | ![The Black Holes topic, with its moons, a wormhole and a lensed black hole](docs/topic.png) |

## Develop

```sh
npm install
npm run dev      # local site
npm run check    # typecheck, tests, build
npm run shot -- '#/g/mechanics' shots/mechanics.png   # screenshot (needs: npx playwright install chromium)
```

Every push to `main` that passes the checks deploys to GitHub Pages.

The vision, knowledge model, curriculum sources and architecture are in the
[design document](docs/DESIGN.md).

## Curriculum note

The topic graph is an editorial synthesis of AP, University of Alaska course requirements and standard
textbooks. It is a study aid, not degree advice.
