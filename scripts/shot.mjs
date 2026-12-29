// Screenshot a page of the built or dev site.
//   node scripts/shot.mjs '#/g/mechanics' shots/mech.png [--size 1280x800] [--wait 4000] [--url http://localhost:5173/]
//        [--click 'css'] [--storage '{"json":"for localStorage physics-nutshell"}']
// Starts its own Vite dev server on a free port unless --url is given. Prints console errors and exits 1 if there were any.
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const { values: o, positionals: [hash = '#/', out = 'shots/shot.png'] } = parseArgs({
  allowPositionals: true,
  options: {
    size: { type: 'string', default: '1280x800' }, wait: { type: 'string', default: '4000' },
    url: { type: 'string' }, click: { type: 'string', multiple: true, default: [] }, storage: { type: 'string' },
  },
})
const [width, height] = o.size.split('x').map(Number)
let server
let url = o.url
if (!url) {
  server = await createServer({ server: { port: 0, host: '127.0.0.1', hmr: false }, logLevel: 'error' })
  await server.listen()
  url = `http://127.0.0.1:${server.httpServer.address().port}/`
}
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const errors = []
try {
  const page = await browser.newPage({ viewport: { width, height } })
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  if (o.storage) await page.addInitScript((s) => localStorage.setItem('physics-nutshell', s), o.storage)
  await page.goto(url + hash)
  await page.waitForTimeout(Number(o.wait))
  for (const sel of o.click) { await page.click(sel, { timeout: 5000 }); await page.waitForTimeout(1200) }
  mkdirSync(dirname(out), { recursive: true })
  await page.screenshot({ path: out, timeout: 60000 })
  console.log('saved', out)
} finally {
  await browser.close()
  await server?.close()
}
if (errors.length) { console.error('Console errors:\n' + [...new Set(errors)].join('\n')); process.exit(1) }
