// Drives the real map with mouse, wheel, touch and keys and checks where each one leads.
//   node scripts/check-navigation.mjs
// Takes a few minutes, because the map is drawn in software.
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 0, host: '127.0.0.1', hmr: false }, logLevel: 'error' })
await server.listen()
const url = `http://127.0.0.1:${server.httpServer.address().port}/`
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
let bad = 0
const check = (name, got, want) => { const ok = want instanceof RegExp ? want.test(got) : got === want; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, '->', got) }
const saved = JSON.stringify({ state: { marks: {}, goal: null, onboarded: true, quality: 'low' }, version: 1 })
async function open(hash, opts = {}) {
  const p = await b.newPage({ viewport: { width: 900, height: 600 }, ...opts })
  p.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e) })
  await p.addInitScript((s) => localStorage.setItem('physics-nutshell', s), saved)
  await p.goto(url + hash)
  await p.waitForSelector('.marker.is-shown', { timeout: 60000 })
  await p.waitForTimeout(6000)
  return p
}
const hash = (p) => p.evaluate(() => location.hash)
const spot = (p, id) => p.evaluate((id) => { const r = document.querySelector(`[data-marker="${id}"]`).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, id)
const wheel = (p, x, y, steps) => p.evaluate(async ([x, y, steps]) => {
  const c = document.querySelector('.world canvas')
  for (const [dy, wait] of steps) { c.dispatchEvent(new WheelEvent('wheel', { deltaY: dy, clientX: x, clientY: y, bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, wait)) }
}, [x, y, steps])
const settle = (p, ms = 5000) => p.waitForTimeout(ms)
const notch = (dy, n) => Array.from({ length: n }, () => [dy, 60])
const swipe = (dy) => Array.from({ length: 110 }, (_, i) => [dy * Math.exp(-i / 30), 16])

let p = await open('#/')
let [x, y] = await spot(p, 'mechanics')
await p.mouse.move(x, y); await settle(p, 1500)
check('hover cursor', await p.evaluate(() => document.querySelector('.world canvas').parentElement.style.cursor), 'pointer')
await p.mouse.click(x, y); await settle(p)
check('click galaxy', await hash(p), '#/g/mechanics');
[x, y] = await spot(p, 'mechanics/momentum')
await p.mouse.click(x, y); await settle(p)
check('click planet', await hash(p), '#/t/mechanics/momentum')
await p.keyboard.press('Escape'); await settle(p)
check('Esc leaves planet', await hash(p), '#/g/mechanics')
await p.keyboard.press('Escape'); await settle(p)
check('Esc leaves galaxy', await hash(p), '#/')
await p.keyboard.press('Escape')
check('Esc at the top', await hash(p), '#/');
[x, y] = await spot(p, 'optics')
await wheel(p, x, y, notch(-100, 3)); await settle(p)
check('wheel in on a galaxy', await hash(p), '#/g/optics');
[x, y] = await spot(p, 'optics/lasers')
await wheel(p, x, y, notch(-100, 3)); await settle(p)
check('wheel in on a planet', await hash(p), '#/t/optics/lasers')
await wheel(p, 300, 300, notch(100, 4)); await settle(p)
check('wheel out of planet', await hash(p), '#/g/optics')
await wheel(p, 300, 300, notch(100, 4)); await settle(p)
check('wheel out of galaxy', await hash(p), '#/')
await wheel(p, 300, 300, notch(100, 12)); await settle(p, 1500)
check('wheel out at the top stays', await hash(p), '#/')
await p.close()

p = await open('#/t/optics/lasers')
await wheel(p, 300, 300, swipe(90)); await settle(p)
check('trackpad swipe out with momentum: one level', await hash(p), '#/g/optics');
await wheel(p, 300, 300, swipe(90)); await settle(p)
check('second swipe: next level', await hash(p), '#/')
await p.mouse.move(450, 300); await p.mouse.down(); await p.mouse.move(300, 220, { steps: 6 }); await p.mouse.up(); await settle(p, 1500)
check('drag is not a click', await hash(p), '#/')
await p.evaluate(() => { location.hash = '#/g/chemistry' }); await p.waitForTimeout(500); await p.evaluate(() => { location.hash = '#/t/quantum-fields/dirac-equation' }); await settle(p)
check('interrupted flight lands', await hash(p), '#/t/quantum-fields/dirac-equation')
check('arrived: neighbours labelled', String(await p.evaluate(() => document.querySelectorAll('.marker.of-topic.is-shown').length)), /[1-3]/);
const hole = await p.evaluate(() => document.querySelector('.of-wormhole').dataset.marker);
[x, y] = await spot(p, hole)
await p.mouse.click(x, y); await settle(p)
check('wormhole ' + hole, await hash(p), '#/t/' + hole.replace('wormhole ', ''))
await p.close()

// Pinch on a phone, through the browser's own touch input
p = await open('#/', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
const cdp = await p.context().newCDPSession(p)
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) })
const pinch = async (x, y, from, to) => {
  await touch('touchStart', [[x - from, y], [x + from, y]])
  for (let i = 1; i <= 20; i++) { const d = from + ((to - from) * i) / 20; await touch('touchMove', [[x - d, y], [x + d, y]]); await p.waitForTimeout(30) }
  await touch('touchEnd', [])
};
[x, y] = await spot(p, 'math-methods')
await pinch(x, y, 20, 90); await settle(p)
check('pinch in', await hash(p), '#/g/math-methods')
await pinch(200, 400, 150, 30); await settle(p)
check('pinch out', await hash(p), '#/')
const before = await spot(p, 'math-methods')
await touch('touchStart', [[200, 600]]); for (let i = 1; i <= 10; i++) await touch('touchMove', [[200, 600 - i * 20]]); await touch('touchEnd', [])
await settle(p, 1500)
const after = await spot(p, 'math-methods')
check('drag pans the phone map', String(Math.round(after[1] - before[1])), /^-\d{2,}/);
[x, y] = await spot(p, 'modern-physics')
await p.touchscreen.tap(x, y); await settle(p)
check('tap', await hash(p), '#/g/modern-physics')
// The same gesture must translate the camera on planets, even in landscape.
const pose = () => p.evaluate(async () => {
  const { now } = (await import('/src/scene/rig.ts')).rig
  return { x: now.target.x, y: now.target.y, distance: now.distance }
})
for (const route of ['#/g/mechanics', '#/t/mechanics/momentum']) {
  await p.evaluate((h) => { location.hash = h }, route)
  await settle(p)
  const start = await pose()
  await touch('touchStart', [[150, 260]])
  await touch('touchMove', [[190, 290]])
  await touch('touchEnd', [])
  await settle(p, 800)
  const moved = await pose()
  check(route + ' pans on both axes', Math.abs(start.x - moved.x) > 0.01 && Math.abs(start.y - moved.y) > 0.01, true)
  await pinch(175, 245, 50, 75)
  await settle(p, 800)
  check(route + ' pinch zooms in place', await hash(p), route)
  check(route + ' gets closer', (await pose()).distance < start.distance * 0.8, true)
  await p.getByRole('button', { name: 'Reset view' }).tap()
  await settle(p, 900)
  const reset = await pose()
  check(route + ' resets pan and zoom', Math.hypot(reset.x - start.x, reset.y - start.y, reset.distance - start.distance) < 0.01, true)
  await p.setViewportSize({ width: 667, height: 375 })
  await settle(p, 1200)
}
await b.close()
await server.close()
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0)
