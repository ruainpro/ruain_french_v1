// npm run paid:test   Runs the real server on this computer with a pretend Stripe and a pretend Google.
// Nothing leaves the computer and no account is needed. Run `npm run paid:build` first.
// `--serve` keeps it running after the checks, for a look in the browser.
import { spawn, spawnSync } from 'node:child_process'
import { createHmac, createSign, generateKeyPairSync } from 'node:crypto'
import { mkdtempSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { CURRENCY, lookupKey, PLANS, STRIPE_VERSION } from './plans.js'

const PORT = Number(process.env.PORT ?? 4401)
const MOCK = PORT + 1
const SITE = `http://localhost:${PORT}`
const HOOK = 'whsec_local_test'
const CLIENT = 'local-test.apps.googleusercontent.com'
const sec = () => Math.floor(Date.now() / 1000)
const DAY = 86400

/* ---------- Pretend Google and Stripe ---------- */
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
const other = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url')
function token(who, change = {}, key = privateKey) {
  const body = `${b64({ alg: 'RS256', kid: 'k1' })}.${b64({ iss: 'https://accounts.google.com', aud: CLIENT, sub: who, email: `${who}@example.com`, email_verified: true, name: who, exp: sec() + 3600, ...change })}`
  return `${body}.${createSign('RSA-SHA256').update(body).sign(key).toString('base64url')}`
}
const db = { customers: [], subs: [], sessions: [], down: false, asked: [] }
const prices = Object.entries(PLANS).map(([plan, p]) => ({ id: `price_${plan}`, unit_amount: p.amount, currency: CURRENCY, recurring: { interval: p.interval }, lookup: lookupKey(plan) }))
const addSub = (customer, plan, status, ends, more = {}) => {
  const s = { id: `sub_${db.subs.length}`, customer, status, created: sec() + db.subs.length, trial_end: null, cancel_at_period_end: false, items: { data: [{ current_period_end: ends, price: prices.find((p) => p.id === `price_${plan}`) }] }, ...more }
  db.subs.push(s)
  return s
}
/** What Stripe does when the customer fills in the card */
const pay = (session) => {
  session.status = 'complete'
  const days = Number(session.body['subscription_data[trial_period_days]'] ?? 0)
  const plan = session.body['line_items[0][price]'].slice(6)
  return days ? addSub(session.body.customer, plan, 'trialing', sec() + days * DAY, { trial_end: sec() + days * DAY }) : addSub(session.body.customer, plan, 'active', sec() + 30 * DAY)
}
const mock = createServer(async (req, res) => {
  let text = ''
  for await (const c of req) text += c
  const url = new URL(req.url, 'http://x')
  const body = Object.fromEntries(new URLSearchParams(text))
  const send = (data, status = 200) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)) }
  if (url.pathname === '/certs') return send({ keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'k1' }] })
  // The card page: paying sends the customer back, like Stripe does
  if (url.pathname.startsWith('/pay/')) {
    const s = db.sessions.find((x) => url.pathname.endsWith(`/${x.id}`))
    pay(s)
    res.writeHead(302, { Location: s.body.success_url.replace('{CHECKOUT_SESSION_ID}', s.id) })
    return res.end()
  }
  const p = url.pathname.replace('/v1/', '')
  db.asked.push(`${req.method} ${p}`)
  if (db.down) return send({ error: { type: 'api_error' } }, 500)
  if (req.headers.authorization !== 'Bearer sk_test_local' || req.headers['stripe-version'] !== STRIPE_VERSION) return send({ error: { code: 'bad_request' } }, 401)
  const customer = url.searchParams.get('customer')
  if (p === 'customers') { const c = { id: `cus_${db.customers.length}`, ...body }; db.customers.push(c); return send(c) }
  if (p === 'subscriptions') return send({ data: db.subs.filter((s) => s.customer === customer) })
  if (p === 'prices') return send({ data: prices.filter((x) => x.lookup === url.searchParams.get('lookup_keys[]')) })
  if (p === 'billing_portal/sessions') return send({ url: `${SITE}/terms?portal=${body.customer}` })
  if (p === 'checkout/sessions' && req.method === 'GET') return send({ data: db.sessions.filter((s) => s.body.customer === customer && s.status === 'open') })
  if (p === 'checkout/sessions') { const s = { id: `cs_${db.sessions.length}`, status: 'open', body }; db.sessions.push(s); return send({ id: s.id, url: `http://localhost:${MOCK}/pay/${s.id}` }) }
  if (p.endsWith('/expire')) { const s = db.sessions.find((x) => p.includes(`/${x.id}/`)); s.status = 'expired'; return send(s) }
  send({ error: { code: 'unknown', path: p } }, 404)
})

/* ---------- Start ---------- */
const state = mkdtempSync(join(tmpdir(), 'french-paid-'))
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' }
const made = spawnSync('npx', ['wrangler', 'd1', 'execute', 'french-for-pr', '--local', '--persist-to', state, '--file', 'paid/schema.sql', '-y'], { encoding: 'utf8', env })
if (made.status) { console.error(made.stdout, made.stderr); process.exit(1) }
await new Promise((r) => mock.listen(MOCK, '127.0.0.1', r))
const vars = { GOOGLE_CLIENT_ID: CLIENT, GOOGLE_CERTS: `http://127.0.0.1:${MOCK}/certs`, STRIPE_API: `http://127.0.0.1:${MOCK}`, STRIPE_SECRET_KEY: 'sk_test_local', STRIPE_WEBHOOK_SECRET: HOOK, SESSION_SECRET: 'x'.repeat(40), OWNER_EMAILS: 'owner@example.com' }
const server = spawn('npx', ['wrangler', 'dev', '--port', String(PORT), '--persist-to', state, '--show-interactive-dev-session=false', ...Object.entries(vars).flatMap(([k, v]) => ['--var', `${k}:${v}`])], { env, detached: true })
let log = ''
server.stdout.on('data', (d) => { log += d })
server.stderr.on('data', (d) => { log += d })
let stopped = false
const stop = () => {
  if (stopped) return
  stopped = true
  try { process.kill(-server.pid) } catch { /* already gone */ }
  mock.close()
}
process.on('SIGINT', () => { stop(); process.exit() })
process.on('SIGTERM', () => { stop(); process.exit() })
let up = false
for (let i = 0; i < 80 && !up; i++) { await new Promise((r) => setTimeout(r, 250)); up = await fetch(`${SITE}/welcome`).then((r) => r.ok, () => false) }
if (!up) { console.error('The server did not start\n', log); stop(); process.exit(1) }

/* ---------- Helpers ---------- */
let bad = 0
const is = (name, ok, info = '') => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` ${JSON.stringify(info)}`}`) }
const call = async (path, { cookie, body, headers } = {}) => {
  const r = await fetch(SITE + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { ...(cookie && { Cookie: cookie }), ...(body && { Origin: SITE, 'Content-Type': 'application/json' }), ...headers }, body: body && JSON.stringify(body) })
  const text = await r.text()
  let data = {}
  try { data = JSON.parse(text) } catch { /* a page or a file */ }
  return { status: r.status, data, text, to: r.headers.get('location'), cookie: r.headers.get('set-cookie'), cache: r.headers.get('cache-control') }
}
const login = async (who, ...x) => (await call('/api/login', { body: { credential: token(who, ...x) } })).cookie?.split(';')[0]
const hook = (customer, { secret = HOOK, at = sec(), extra = '' } = {}) => {
  const raw = JSON.stringify({ type: 'customer.subscription.updated', data: { object: { customer } } })
  const sig = createHmac('sha256', secret).update(`${at}.${raw}`).digest('hex')
  return fetch(`${SITE}/api/stripe-webhook`, { method: 'POST', headers: { 'Stripe-Signature': `t=${at},${extra}v1=${sig}` }, body: raw }).then((r) => r.status)
}
const PAGE = { headers: { Accept: 'text/html' } }

try {
  /* ---------- Closed door ---------- */
  const js = (await import('node:fs')).readdirSync('dist-paid/assets').find((f) => f.endsWith('.js'))
  const asset = `/assets/${js}`
  is('welcome and terms are open', (await call('/welcome')).text.includes('CA$30') && (await call('/terms')).text.includes('once per person'))
  is('icons and welcome script are open', (await call('/favicon.svg')).status === 200 && (await call('/welcome.js')).status === 200)
  for (const p of ['/', '/levels/a1', '/index.html']) { const r = await call(p, PAGE); is(`${p} sends a visitor to /welcome`, r.status === 302 && r.to === '/welcome' && !r.text.includes('<div id="root"'), r) }
  for (const p of [asset, '/posters/a0.png', '/assets/../assets/' + js, `/%61ssets/${js}`, `//assets/${js}`, `/welcome/..${asset}`, `/welcome.html/..%2fassets%2f${js}`]) { const r = await call(p); is(`file closed: ${p.slice(0, 40)}`, r.status !== 200 || r.text.length < 2000, r.status) }
  is('POST to a course file is closed', (await call(asset, { body: {} })).status === 401)

  /* ---------- Sign in ---------- */
  for (const [name, change, key] of [['wrong signature', {}, other], ['other website', { aud: 'x' }], ['expired', { exp: sec() - 10 }], ['wrong issuer', { iss: 'https://evil.example' }], ['email not verified', { email_verified: false }]]) is(`sign-in refused: ${name}`, !(await login('eve', change, key)))
  const none = `${b64({ alg: 'none', kid: 'k1' })}.${b64({ iss: 'accounts.google.com', aud: CLIENT, sub: 'eve', email: 'e@e.e', email_verified: true, exp: sec() + 99 })}.`
  is('sign-in refused: no signature', (await call('/api/login', { body: { credential: none } })).status === 401)
  is('sign-in refused: nonsense', (await call('/api/login', { body: { credential: 'abc' } })).status === 401)
  is('sign-in from another website is refused', (await call('/api/login', { body: { credential: token('eve') }, headers: { Origin: 'https://evil.example' } })).status === 403)
  const full = (await call('/api/login', { body: { credential: token('ann') } })).cookie ?? ''
  is('cookie is HttpOnly, Secure, SameSite', /HttpOnly/.test(full) && /Secure/.test(full) && /SameSite=Lax/.test(full), full)
  const ann = full.split(';')[0]
  let me = (await call('/api/me', { cookie: ann })).data
  is('signed in, but not open yet', me.signedIn && !me.open && me.trial, me)
  is('signed in without paying: file closed', (await call(asset, { cookie: ann })).status === 401)
  is('a changed cookie is refused', !(await call('/api/me', { cookie: ann.slice(0, -3) + 'AAA' })).data.signedIn && !(await call('/api/me', { cookie: ann.replace(/=[^.]+/, `=${b64('owner')}`) })).data.signedIn)

  /* ---------- Trial ---------- */
  is('checkout needs sign-in', (await call('/api/checkout', { body: { plan: 'month' } })).status === 401)
  is('unknown plan is refused', (await call('/api/checkout', { cookie: ann, body: { plan: 'toString' } })).status === 400)
  is('return page without paying opens nothing', (await call('/api/return?session_id=x', { cookie: ann })).to === `${SITE}/welcome?paid` && !(await call('/api/me', { cookie: ann })).data.open)
  let r = await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })
  let s = db.sessions.at(-1)
  is('month: right price, 7 days free, card first', r.data.url && s.body['line_items[0][price]'] === 'price_month' && s.body['subscription_data[trial_period_days]'] === '7' && s.body.payment_method_collection === 'always' && s.body.mode === 'subscription', s.body)
  await call('/api/checkout', { cookie: ann, body: { plan: 'year' } })
  is('year: right price, and the older payment page is closed', db.sessions.at(-1).body['line_items[0][price]'] === 'price_year' && s.status === 'expired' && db.customers.length === 1)
  s = db.sessions.at(-1)
  const sub = pay(s)
  await call(`/api/return?session_id=${s.id}`, { cookie: ann })
  me = (await call('/api/me', { cookie: ann })).data
  is('trial is open until day 7', me.open && me.status === 'trialing' && me.plan === 'year' && Math.abs(me.ends - sec() - 7 * DAY) < 60, me)
  const f = await call(asset, { cookie: ann })
  is('the course opens', f.status === 200 && f.text.length > 2000 && f.cache === 'private, no-cache' && (await call('/levels/a1', { cookie: ann, ...PAGE })).text.includes('id="root"'), f.cache)
  is('no second subscription', (await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })).status === 409)
  is('manage page opens', (await call('/api/portal', { cookie: ann, body: {} })).data.url?.includes('cus_0'))

  /* ---------- News from Stripe ---------- */
  const cus = sub.customer
  const open = async () => (await call('/api/me', { cookie: ann })).data
  sub.status = 'canceled'
  is('false news is refused', (await hook(cus, { secret: 'whsec_wrong' })) === 400 && (await hook(cus, { at: sec() - 900 })) === 400 && (await open()).open)
  is('news with two signatures is accepted', (await hook(cus, { extra: `v1=${'0'.repeat(64)},v0=abc,` })) === 200 && !(await open()).open)
  is('after the end: file closed', (await call(asset, { cookie: ann })).status === 401)
  Object.assign(sub, { status: 'active', cancel_at_period_end: true })
  sub.items.data[0].current_period_end = sec() + 20 * DAY
  await hook(cus)
  me = await open()
  is('cancelled, but open until the paid period ends', me.open && me.stopping && Math.abs(me.ends - sec() - 20 * DAY) < 60, me)
  sub.status = 'past_due'
  await hook(cus)
  me = await open()
  is('card failed: closed, and no second subscription', !me.open && me.status === 'past_due' && (await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })).status === 409, me)
  sub.status = 'canceled'
  await hook(cus)
  await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })
  is('coming back: no second free trial', !('subscription_data[trial_period_days]' in db.sessions.at(-1).body))
  const again = pay(db.sessions.at(-1))
  await hook(cus)
  is('coming back: open again', (await open()).open)
  db.down = true
  is('Stripe is down: news is not lost (Stripe will send it again)', (await hook(cus)) === 502)
  is('Stripe is down: paying people still get in', (await open()).open)
  is('Stripe is down: checkout says so', (await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })).status === 502)
  db.down = false

  /* ---------- No news came ---------- */
  again.items.data[0].current_period_end = sec() - 10
  await hook(cus)
  again.items.data[0].current_period_end = sec() + 30 * DAY
  const sql = (q) => spawnSync('npx', ['wrangler', 'd1', 'execute', 'french-for-pr', '--local', '--persist-to', state, '--command', q, '-y'], { encoding: 'utf8', env })
  sql(`UPDATE users SET checked = 0, ends = ${sec() - 9000} WHERE sub = 'ann'`)
  me = await open()
  is('renewed without news: the server asks Stripe itself', me.open && me.ends > sec() + 29 * DAY, me)

  /* ---------- Owner, second person, test and live ---------- */
  const owner = await login('owner')
  me = (await call('/api/me', { cookie: owner })).data
  is('the owner is in for free', me.open && me.owner && (await call(asset, { cookie: owner })).status === 200, me)
  const bob = await login('bob')
  is('another person is not open', !(await call('/api/me', { cookie: bob })).data.open)
  sql("UPDATE users SET live = 1 WHERE sub = 'ann'")
  is('a subscription from the other Stripe mode opens nothing', !(await open()).open)
  await call('/api/checkout', { cookie: ann, body: { plan: 'month' } })
  is('… and a new customer is made', db.customers.length === 2 && !(await open()).status)
  is('sign out', /Max-Age=0/.test((await call('/api/logout', { cookie: ann, body: {} })).cookie ?? ''))
  is('config shows no secret', !/sk_test|whsec|xxxx/.test((await call('/api/config')).text) && (await call('/api/config')).data.ready)
} catch (e) { bad++; console.error('FAIL', e) }

console.log(bad ? `\n${bad} checks FAILED\n${log.slice(-1500)}` : '\nAll checks passed')
if (process.argv.includes('--serve')) {
  // For the browser test: a fresh sign-in token for any name
  createServer((q, a) => { a.writeHead(200, { 'Access-Control-Allow-Origin': '*' }); a.end(token(new URL(q.url, 'http://x').searchParams.get('who') ?? 'guest')) }).listen(PORT + 2, '127.0.0.1')
  console.log(`Running at ${SITE}/welcome`)
} else { stop(); process.exit(bad ? 1 : 0) }
