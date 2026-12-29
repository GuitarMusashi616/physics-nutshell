# Working on Physics Nutshell

Read `docs/DESIGN.md` first: it has the vision, the file ownership table and the quality bars.

- `npm run check` must pass before every commit. Look at your work with `node scripts/shot.mjs` (see its header).
- After touching `src/scene`, run `node scripts/check-navigation.mjs`: it clicks, scrolls and flies through the map.
- After touching a shader, run `node scripts/check-pixels.mjs` (CI does too). Never give `pow()` a negative number, not even
  by a rounding error: some graphics cards return NaN, and the glow makes one NaN pixel flicker over much of the screen.
- `#/dev/art/<kind>`, `#/dev/art/all` and `#/dev/sim/<id>` preview one model or simulation alone.
- Art, sims and content are found by `import.meta.glob`. Add files; do not create registries.
- Topic ids in `src/data/curriculum.ts` are permanent. Every prerequisite must come earlier in the file.
- Do not use drei's `<Html>` or `<Text>`: `<Html>` loses labels under React 19 (use `src/scene/labels.tsx`)
  and `<Text>` downloads a font at run time. No runtime network requests of any kind.
- `three` is pinned to 0.187 because `postprocessing` does not support 0.188 yet.
- Keep code small and plain. No dead code, no speculative options. Comment only what the code cannot say.
- UI text: plain words, sentence case, no hype.
