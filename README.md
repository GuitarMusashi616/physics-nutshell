<img src="assets/icon.svg" width="64" height="64" alt="">

# Physics Nutshell

**[Open the map →](https://guitarmusashi616.github.io/physics-nutshell/)**

A 3D map of physics you can fly through, from high school to the edge of research, along with the
chemistry, maths and astronomy that connect to it. Courses are galaxies, topics are planets, key
ideas are moons.

Use it to:

- **See the whole field** and how 198 topics in 22 subjects depend on each other.
- **Find your gaps.** Mark the courses you took and it shows what you missed underneath them.
- **See what comes next**, or pick a goal and get the shortest route there.

Your progress stays in your browser.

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
