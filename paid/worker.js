// The server of the paid site (Cloudflare Worker). It stands in front of every file:
//   /welcome, /terms, icons   open to everyone
//   /api/*                    sign in with Google, pay with Stripe, manage the subscription
//   everything else           only with a running trial or a paid subscription
// Secrets (set by `npm run paid:setup`): STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PORTAL, SESSION_SECRET, OWNER_EMAILS
import { CURRENCY, lookupKey, PLANS, STRIPE_VERSION, TRIAL_DAYS } from './plans.js'

const OPEN = /^\/(welcome|terms)(\.html)?$|^\/welcome\.(css|js)$|^\/(favicon\.svg|apple-touch-icon\.png|pwa-\d+\.png|manifest\.webmanifest|sw\.js|registerSW\.js|workbox-[\w-]+\.js|robots\.txt)$/
const SESSION_DAYS = 30
const COOKIE = '__Host-session'
const now = () => Math.floor(Date.now() / 1000)
const json = (data, status = 200, headers = {}) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
class Problem extends Error {
  constructor(status, code) { super(code); this.status = status }
}

/* ---------- Small crypto helpers ---------- */
const enc = new TextEncoder()
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
const hmacKey = (secret) => crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])

/* ---------- Session cookie: id.expiry.signature ---------- */
async function makeCookie(env, sub) {
  const body = `${b64(enc.encode(sub))}.${now() + SESSION_DAYS * 86400}`
  const sig = b64(await crypto.subtle.sign('HMAC', await hmacKey(env.SESSION_SECRET), enc.encode(body)))
  return `${COOKIE}=${body}.${sig}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`
}
async function userOf(request, env) {
  const raw = (request.headers.get('Cookie') ?? '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1)
  const [id, exp, sig] = raw?.split('.') ?? []
  if (!sig || !(Number(exp) > now())) return null
  try {
    if (!(await crypto.subtle.verify('HMAC', await hmacKey(env.SESSION_SECRET), unb64(sig), enc.encode(`${id}.${exp}`)))) return null
    const u = await env.DB.prepare('SELECT * FROM users WHERE sub = ?').bind(new TextDecoder().decode(unb64(id))).first()
    // A test-card subscription opens nothing once the site takes real payments
    return u && u.live !== liveMode(env) ? { ...u, customer: null, status: null, plan: null, ends: 0, stopping: 0 } : u
  } catch {
    return null
  }
}

/* ---------- Google sign-in: is this ID token real, for us, and still valid? ---------- */
let certs = { at: 0, keys: [] }
async function googleKey(env, kid) {
  const find = () => certs.keys.find((k) => k.kid === kid)
  // Refresh every hour, and at most once a minute for a key we have not seen yet
  if (now() - certs.at > 3600 || (!find() && now() - certs.at > 60)) {
    const r = await fetch(env.GOOGLE_CERTS || 'https://www.googleapis.com/oauth2/v3/certs')
    if (!r.ok) throw new Problem(503, 'google')
    certs = { at: now(), keys: (await r.json()).keys }
  }
  return find()
}
async function readGoogleToken(env, token) {
  try {
    const [h, p, s] = String(token).split('.')
    const head = JSON.parse(new TextDecoder().decode(unb64(h)))
    const jwk = head.alg === 'RS256' && (await googleKey(env, head.kid))
    if (!jwk) return null
    const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
    if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64(s), enc.encode(`${h}.${p}`)))) return null
    const who = JSON.parse(new TextDecoder().decode(unb64(p)))
    const ok = who.aud === env.GOOGLE_CLIENT_ID && ['accounts.google.com', 'https://accounts.google.com'].includes(who.iss) && who.exp > now() && who.email_verified === true && who.sub && who.email
    return ok ? who : null
  } catch (e) {
    if (e instanceof Problem) throw e
    return null
  }
}

/* ---------- Stripe ---------- */
const liveMode = (env) => (/^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY ?? '') ? 1 : 0)
async function stripe(env, path, body) {
  const r = await fetch(`${env.STRIPE_API || 'https://api.stripe.com'}/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Stripe-Version': STRIPE_VERSION, ...(body && { 'Content-Type': 'application/x-www-form-urlencoded' }) },
    body: body && new URLSearchParams(body),
  })
  const data = await r.json()
  if (!r.ok) {
    console.error('stripe', path.split('?')[0], r.status, data.error?.code ?? data.error?.type)
    throw new Problem(502, 'stripe')
  }
  return data
}
const subscriptionsOf = async (env, customer) => (await stripe(env, `subscriptions?customer=${encodeURIComponent(customer)}&status=all&limit=100`)).data

const RANK = { active: 5, trialing: 5, past_due: 4, unpaid: 3, paused: 3, incomplete: 2, canceled: 1, incomplete_expired: 0 }
/** Stripe is the truth. Every event, return and doubt ends here: ask again and save the answer. */
async function sync(env, customer) {
  const s = (await subscriptionsOf(env, customer)).sort((a, b) => (RANK[b.status] ?? 0) - (RANK[a.status] ?? 0) || b.created - a.created)[0]
  const item = s?.items.data[0]
  const row = {
    status: s?.status ?? null,
    plan: item?.price.recurring?.interval ?? null,
    ends: (s?.status === 'trialing' ? s.trial_end : item?.current_period_end) ?? 0,
    stopping: s?.cancel_at_period_end || s?.cancel_at ? 1 : 0,
  }
  await env.DB.prepare('UPDATE users SET status = ?, plan = ?, ends = ?, stopping = ?, checked = ? WHERE customer = ?').bind(row.status, row.plan, row.ends, row.stopping, now(), customer).run()
  return row
}

const owners = (env) => (env.OWNER_EMAILS ?? '').toLowerCase().split(/[\s,]+/).filter(Boolean)
const isOwner = (env, u) => owners(env).includes(u.email.toLowerCase())
/** May this person open the course? */
async function access(env, u) {
  if (!u) return { user: null, open: false }
  if (isOwner(env, u)) return { user: u, open: true, owner: true }
  // The period is over but no news came from Stripe: ask (at most every 5 minutes)
  if (['active', 'trialing'].includes(u.status) && u.ends < now() && u.checked < now() - 300) {
    try { u = { ...u, ...(await sync(env, u.customer)) } } catch { /* Stripe is not answering: the hour below decides */ }
  }
  return { user: u, open: ['active', 'trialing'].includes(u.status) && u.ends > now() - 3600 }
}

async function verifyWebhook(request, env) {
  const raw = await request.text()
  const parts = (request.headers.get('Stripe-Signature') ?? '').split(',').map((x) => x.trim().split('='))
  const t = parts.find(([k]) => k === 't')?.[1]
  if (!t || Math.abs(now() - Number(t)) > 300) return null
  const key = await hmacKey(env.STRIPE_WEBHOOK_SECRET)
  for (const [k, v] of parts) {
    if (k !== 'v1' || !/^[0-9a-f]{64}$/.test(v)) continue
    const sig = Uint8Array.from(v.match(/../g), (x) => parseInt(x, 16))
    if (await crypto.subtle.verify('HMAC', key, sig, enc.encode(`${t}.${raw}`))) return JSON.parse(raw)
  }
  return null
}

/* ---------- /api ---------- */
const ready = (env) => !!(env.GOOGLE_CLIENT_ID && env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET && (env.SESSION_SECRET ?? '').length >= 32)

async function startCheckout(env, u, plan, origin) {
  if (!Object.hasOwn(PLANS, plan)) throw new Problem(400, 'plan')
  if (isOwner(env, u)) throw new Problem(409, 'already')
  let { customer } = u
  if (!customer) {
    customer = (await stripe(env, 'customers', { email: u.email, name: u.name, 'metadata[sub]': u.sub })).id
    await env.DB.prepare('UPDATE users SET customer = ?, live = ?, status = NULL, plan = NULL, ends = 0, stopping = 0 WHERE sub = ? AND (customer IS NULL OR live <> ?)').bind(customer, liveMode(env), u.sub, liveMode(env)).run()
    customer = (await env.DB.prepare('SELECT customer FROM users WHERE sub = ?').bind(u.sub).first()).customer
  }
  // Never two subscriptions for one person, and only one free trial
  const past = await subscriptionsOf(env, customer)
  if (past.some((s) => ['active', 'trialing', 'past_due', 'unpaid', 'paused'].includes(s.status))) {
    await sync(env, customer)
    throw new Problem(409, 'already')
  }
  const old = await stripe(env, `checkout/sessions?customer=${encodeURIComponent(customer)}&status=open&limit=20`)
  for (const s of old.data) await stripe(env, `checkout/sessions/${s.id}/expire`, {})
  const key = lookupKey(plan)
  const price = (await stripe(env, `prices?active=true&lookup_keys[]=${key}`)).data[0]
  if (!price || price.unit_amount !== PLANS[plan].amount || price.currency !== CURRENCY) throw new Problem(503, 'price')
  const trial = !past.some((s) => s.trial_end || ['canceled', 'active'].includes(s.status))
  const session = await stripe(env, 'checkout/sessions', {
    mode: 'subscription', customer, client_reference_id: u.sub,
    'line_items[0][price]': price.id, 'line_items[0][quantity]': '1',
    payment_method_collection: 'always',
    ...(trial && { 'subscription_data[trial_period_days]': String(TRIAL_DAYS) }),
    success_url: `${origin}/api/return?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${origin}/welcome`,
  })
  return session.url
}

async function api(request, env, url) {
  const path = url.pathname.slice(5)
  const post = request.method === 'POST'
  if (path === 'stripe-webhook' && post) {
    const event = env.STRIPE_WEBHOOK_SECRET && (await verifyWebhook(request, env))
    if (!event) return json({ error: 'signature' }, 400)
    const customer = event.data?.object?.customer
    if (typeof customer === 'string') await sync(env, customer)
    return json({ received: true })
  }
  // Only our own pages may send a change
  if (post && request.headers.get('Origin') !== url.origin) return json({ error: 'origin' }, 403)
  if (path === 'config') return json({ ready: ready(env), googleClientId: env.GOOGLE_CLIENT_ID ?? '', test: /^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY ?? '') })
  if (!ready(env)) return json({ error: 'setup' }, 503)

  if (path === 'login' && post) {
    const { credential } = await request.json().catch(() => ({}))
    const who = await readGoogleToken(env, credential)
    if (!who) return json({ error: 'google' }, 401)
    await env.DB.prepare('INSERT INTO users (sub, email, name, created) VALUES (?, ?, ?, ?) ON CONFLICT (sub) DO UPDATE SET email = excluded.email, name = excluded.name').bind(who.sub, who.email, who.name ?? '', now()).run()
    return json({ ok: true }, 200, { 'Set-Cookie': await makeCookie(env, who.sub) })
  }
  if (path === 'logout' && post) return json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` })

  const u = await userOf(request, env)
  if (path === 'me') {
    const a = await access(env, u)
    if (!a.user) return json({ signedIn: false, open: false })
    const { email, name, status, plan, ends, stopping } = a.user
    return json({ signedIn: true, open: a.open, owner: !!a.owner, email, name, status, plan, ends, stopping: !!stopping, trial: !status })
  }
  if (!u) return path === 'return' ? Response.redirect(`${url.origin}/welcome`, 302) : json({ error: 'login' }, 401)
  if (path === 'checkout' && post) return json({ url: await startCheckout(env, u, (await request.json().catch(() => ({}))).plan, url.origin) })
  if (path === 'portal' && post) {
    if (!u.customer) throw new Problem(409, 'none')
    return json({ url: (await stripe(env, 'billing_portal/sessions', { customer: u.customer, return_url: `${url.origin}/welcome`, ...(env.STRIPE_PORTAL && { configuration: env.STRIPE_PORTAL }) })).url })
  }
  // Back from Stripe: do not wait for the webhook
  if (path === 'return') {
    if (u.customer) await sync(env, u.customer)
    return Response.redirect(`${url.origin}/welcome?paid`, 302)
  }
  return json({ error: 'not found' }, 404)
}

/* ---------- Every request ---------- */
const SAFE = { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Strict-Transport-Security': 'max-age=31536000' }
async function file(request, env, open) {
  const r = await env.ASSETS.fetch(request)
  const out = new Response(r.body, r)
  for (const [k, v] of Object.entries(SAFE)) out.headers.set(k, v)
  // Course files must be asked for again each time, so they stop when the subscription stops
  if (!open) out.headers.set('Cache-Control', 'private, no-cache')
  return out
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    try {
      if (url.pathname.startsWith('/api/')) return await api(request, env, url)
      if (OPEN.test(url.pathname)) return await file(request, env, true)
      const a = ready(env) ? await access(env, await userOf(request, env)) : { open: false }
      if (a.open) return await file(request, env, false)
      const page = request.headers.get('Sec-Fetch-Mode') === 'navigate' || (request.headers.get('Accept') ?? '').includes('text/html')
      return page ? new Response(null, { status: 302, headers: { Location: '/welcome', 'Cache-Control': 'no-store' } }) : json({ error: 'subscription' }, 401)
    } catch (e) {
      if (e instanceof Problem) return json({ error: e.message }, e.status)
      console.error(e)
      return json({ error: 'server' }, 500)
    }
  },
}
