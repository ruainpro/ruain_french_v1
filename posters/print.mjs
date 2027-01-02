// Shared by the print posters: turns sheets of HTML into one PDF (Letter, landscape) and one picture per sheet. Needs Google Chrome.
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const W = 1056, H = 816 // 11 × 8.5 inches
export const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Inter:wght@500;600;700&family=Noto+Sans+Devanagari:wght@500;600;700&display=block" rel="stylesheet">`
export const FACES = `<svg width="0" height="0" style="position:absolute"><defs><g id="head"><circle cx="50" cy="50" r="46" fill="#fcd34d" stroke="#92400e" stroke-width="4"/><circle cx="34" cy="38" r="5" fill="#3b2410"/><circle cx="66" cy="38" r="5" fill="#3b2410"/></g>
<symbol id="smile" viewBox="0 0 100 100"><use href="#head"/><path d="M24 58 Q50 84 76 58 Q50 68 24 58Z" fill="#fff" stroke="#7c2d12" stroke-width="4" stroke-linejoin="round"/></symbol><symbol id="open" viewBox="0 0 100 100"><use href="#head"/><ellipse cx="50" cy="69" rx="15" ry="18" fill="#7c2d12"/><ellipse cx="50" cy="79" rx="9" ry="6" fill="#f87171"/></symbol>
<symbol id="lazy" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fcd34d" stroke="#92400e" stroke-width="4"/><path d="M26 40h16M58 40h16" stroke="#3b2410" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="67" rx="11" ry="6" fill="#7c2d12"/></symbol><symbol id="kiss" viewBox="0 0 100 100"><use href="#head"/><circle cx="50" cy="67" r="12" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/><circle cx="50" cy="67" r="4" fill="#5b0f1f"/></symbol></defs></svg>`

/** Every sheet is a `.sheet`. `check`: boxes that must not cut their text. `pictures`: one picture per sheet for the site. `spots`: also write where each [data-fr] word is, so the picture on the site can be tapped. */
export async function renderSheets({ name, html, total, spots = false, pictures = true, check = '.sheet,.cell,td,th,.v,.letter,.tricks,.fr' }) {
  const dir = mkdtempSync(join(tmpdir(), 'poster-'))
  const file = join(dir, `${name}.html`)
  writeFileSync(file, html)
  const port = 9378
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(dir, 'chrome')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
  let page
  for (let i = 0; i < 60 && !page; i++) {
    await sleep(250)
    try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page') } catch { /* Chrome is still starting */ }
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((r) => { ws.onopen = r })
  let id = 0
  const wait = new Map()
  ws.onmessage = (e) => { const m = JSON.parse(e.data); wait.get(m.id)?.(m.result) }
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
  const js = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value

  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1.6, mobile: false })
  await send('Page.navigate', { url: pathToFileURL(file).href })
  await sleep(1500)
  const fonts = await js('document.fonts.ready.then(() => ["Outfit", "Inter", "Noto Sans Devanagari"].map((f) => f + " " + [...document.fonts].some((x) => x.family.includes(f) && x.status === "loaded")).join(", "))')
  const cut = await js('[...document.querySelectorAll(' + JSON.stringify(check) + ')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).map((e) => e.className + ":" + e.textContent.trim().slice(0, 30) + ` ${e.scrollWidth - e.clientWidth},${e.scrollHeight - e.clientHeight}`).join("\\n")')
  const map = await js(`[...document.querySelectorAll(".sheet")].map((s) => { const o = s.getBoundingClientRect(), p = (n, of) => Math.round((n / of) * 1000) / 10
    return [...s.querySelectorAll("[data-fr]")].map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.fr, p(r.x - o.x, ${W}), p(r.y - o.y, ${H}), p(r.width, ${W}), p(r.height, ${H})] }) })`)
  mkdirSync('public/posters', { recursive: true })
  if (spots) writeFileSync(`src/data/posters/${name}.json`, '[\n' + map.map((s) => JSON.stringify(s)).join(',\n') + '\n]\n')
  for (let i = 0; pictures && i < total; i++) {
    const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 82, captureBeyondViewport: true, clip: { x: 0, y: i * H, width: W, height: H, scale: 1 } })
    writeFileSync(`public/posters/${name}-${i + 1}.webp`, Buffer.from(shot.data, 'base64'))
  }
  const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
  writeFileSync(`public/posters/${name}.pdf`, Buffer.from(pdf.data, 'base64'))
  console.log(`${total} sheets  fonts: ${fonts}\ntext cut off:\n${cut || 'none'}`)
  ws.close()
  const gone = new Promise((r) => chrome.once('exit', r))
  chrome.kill()
  await gone
  await sleep(500)
  try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { console.log(`left behind: ${dir}`) }
}
