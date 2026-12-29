// Looks for broken pixels (NaN or infinite) in the high quality map. One is enough to make the glow flicker over a
// large part of the screen.
//   node scripts/check-pixels.mjs
// Two things differ between graphics cards, so the shaders are changed here to always show the worst case:
// - pow() of a negative number is NaN on some.
// - With edge smoothing, a varying at the rim of a shape can be read up to half a pixel outside it, past its range.
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 0, host: '127.0.0.1', hmr: false }, logLevel: 'error' })
await server.listen()
const url = `http://127.0.0.1:${server.httpServer.address().port}/`
const { GALAXIES } = await server.ssrLoadModule('/src/data/curriculum.ts')
// The map, a galaxy, and one topic for each kind of model
const topics = new Map(GALAXIES.flatMap((g) => g.topics).map((t) => [t.art, t.id]))
const places = ['#/', '#/g/mechanics', ...[...topics.values()].map((id) => `#/t/${id}`)]

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 640, height: 400 } })
let bad = 0
page.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e) })
page.on('console', (m) => { if (m.type() === 'error') { bad++; console.log('CONSOLE ERROR', m.text()) } })
await page.addInitScript(() => {
  localStorage.setItem('physics-nutshell', JSON.stringify({ state: { marks: {}, goal: null, onboarded: true, quality: 'high' }, version: 1 }))
  // Software drawing is slow. Without this the map would drop the edge smoothing that brings the fault out.
  const later = window.setTimeout
  window.setTimeout = (f, ms, ...rest) => (ms === 5000 ? 0 : later(f, ms, ...rest))

  const gl = WebGL2RenderingContext.prototype
  const { shaderSource, blitFramebuffer } = gl
  const strict = ['float', 'vec2', 'vec3', 'vec4'].map((t) => `${t} strictPow(${t} x, ${t} y) {
    return ${t === 'float' ? 'x < 0.0' : `any(lessThan(x, ${t}(0.0)))`} ? ${t}(uintBitsToFloat(0x7fc00000u)) : pow(x, y); }`).join('\n')
  const overshoot = (declaration, type, names) => declaration + '\n' + names.split(',').map((n) => n.trim())
    .map((n) => `#define ${n} (${n} + (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) - 0.5) * (dFdx(${n}) + dFdy(${n})))\n`).join('')
  gl.shaderSource = function (shader, source) {
    let own = source.replace(/\bpow\s*\(/g, 'strictPow(')
    if (this.getShaderParameter(shader, this.SHADER_TYPE) === this.FRAGMENT_SHADER) own = own.replace(/\bvarying (float|vec[234]) ([\w, ]+);/g, overshoot)
    shaderSource.call(this, shader, own === source ? source : own.replace(/precision highp int;/, `$&\n${strict}\n`))
  }
  // The smoothed picture is copied out of its multisampled buffer before the glow is added
  window.seen = { frames: 0, broken: 0 }
  gl.blitFramebuffer = function (...a) {
    blitFramebuffer.apply(this, a)
    const [width, height, mask] = [a[6], a[7], a[8]]
    const target = this.getParameter(this.DRAW_FRAMEBUFFER_BINDING)
    if (!target || !(mask & this.COLOR_BUFFER_BIT)) return
    const source = this.getParameter(this.READ_FRAMEBUFFER_BINDING)
    this.bindFramebuffer(this.READ_FRAMEBUFFER, target)
    const pixels = new Float32Array(width * height * 4)
    this.readPixels(0, 0, width, height, this.RGBA, this.FLOAT, pixels)
    this.bindFramebuffer(this.READ_FRAMEBUFFER, source)
    window.seen.frames++
    window.seen.broken += pixels.reduce((n, x) => n + !Number.isFinite(x), 0)
  }
})
await page.goto(url)
for (const place of places) {
  await page.evaluate((hash) => { location.hash = hash; window.seen = { frames: 0, broken: 0 } }, place)
  await page.waitForTimeout(4000)
  await page.waitForFunction(() => window.seen.frames >= 5, null, { timeout: 60000 })
  const { frames, broken } = await page.evaluate(() => window.seen)
  if (broken) bad++
  console.log(broken ? 'FAIL' : 'ok  ', place, `${broken} broken values in ${frames} frames`)
}
await browser.close()
await server.close()
console.log(bad ? `${bad} failed` : 'all passed')
process.exit(bad ? 1 : 0)
