// Turns posters/<name>.html into public/posters/<name>.png (needs Google Chrome).   node posters/render.mjs a0
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { frToDev, frToSay } from '../src/lib/devanagari.ts'

const name = process.argv[2] ?? 'a0'
const port = 9377
const profile = mkdtempSync(join(tmpdir(), 'poster-'))
const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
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

await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1.5, mobile: false })
await send('Page.navigate', { url: pathToFileURL(resolve('posters', `${name}.html`)).href })
await sleep(1500)
// The sound of every French word: Nepali letters · English letters
const list = await js('[...document.querySelectorAll("x-w")].map((e) => e.getAttribute("fr"))')
const sounds = list.map((fr) => { const t = fr.replace(/[…?!.]/g, '').trim(); return [frToDev(t), frToSay(t)] })
await js(`{ const s = ${JSON.stringify(sounds)}; document.querySelectorAll("x-w").forEach((e, i) => { const m = document.createElement("small"); m.innerHTML = "<span></span> <i></i>"; m.firstChild.textContent = s[i][0]; m.lastChild.textContent = s[i][1]; e.append(m) }) }`)
const fonts = await js('document.fonts.ready.then(() => ["Outfit", "Inter", "Noto Sans Devanagari"].map((f) => f + " " + [...document.fonts].some((x) => x.family.includes(f) && x.status === "loaded")).join(", "))')
const height = await js('document.body.scrollHeight')
const cut = await js('[...document.querySelectorAll(".card,.t,.arrow,.card *")].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").map((e) => e.className + ":" + e.textContent.slice(0, 40)).join(" | ")')
// Where each word is, so the picture on the site can be tapped
const map = await js(`(() => { const W = 1600, H = document.body.scrollHeight, p = (n, of) => Math.round((n / of) * 10000) / 100
  const boxes = [...document.querySelectorAll(".card")].map((c) => { const h = c.querySelector("h2"), np = h.querySelector(".np").textContent
    const en = [...h.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim()
    return { n: h.querySelector("u")?.textContent ?? "", en, np, words: [...c.querySelectorAll("x-w")].map((e) => { const r = e.getBoundingClientRect(); return { fr: e.getAttribute("fr"), x: p(r.x, W), y: p(r.y, H), w: p(r.width, W), h: p(r.height, H) } }) } })
  return { height: Math.round(H * 1.5), cut: Math.round((document.querySelector("[data-cut]").getBoundingClientRect().top - 14) * 1.5), boxes: boxes.filter((b) => b.words.length) } })()`)
mkdirSync('src/data/posters', { recursive: true })
writeFileSync(`src/data/posters/${name}.json`, JSON.stringify(map, null, 1) + '\n')
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1600, height, scale: 1 } })
mkdirSync('public/posters', { recursive: true })
writeFileSync(`public/posters/${name}.png`, Buffer.from(shot.data, 'base64'))
console.log(`public/posters/${name}.png  1600 × ${height}  fonts: ${fonts}  text cut off: ${cut || 'none'}`)
ws.close()
const gone = new Promise((r) => chrome.once('exit', r))
chrome.kill()
await gone
// Chrome's helpers may still be writing for a moment
await sleep(500)
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { console.log(`left behind: ${profile}`) }
