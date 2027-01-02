// One command that prepares Stripe and gives the server its secrets:  npm run paid:setup -- https://your-site
// Safe to run again: it reuses what is already there. Use a test key first (sk_test_…), then the live key (sk_live_…).
import { spawn, spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { CURRENCY, lookupKey, PLANS, STRIPE_VERSION, WEBHOOK_EVENTS } from './plans.js'

process.on('uncaughtException', (e) => { console.error(`\n❌ ${e.message === 'fetch failed' ? 'Stripe cannot be reached. Check your internet connection.' : e.message}`); process.exit(1) })
const dry = process.argv.includes('--dry')
const site = process.argv.slice(2).find((a) => /^https?:\/\//.test(a))?.replace(/\/+$/, '')
if (!site || (!site.startsWith('https://') && !dry)) {
  console.error('Give the address of your site, for example:\n  npm run paid:setup -- https://french-for-pr.yourname.workers.dev')
  process.exit(1)
}

/** Ask without showing the key on the screen */
async function hidden(question) {
  const nowhere = new Writable({ write: (_chunk, _encoding, done) => done() })
  const rl = createInterface({ input: process.stdin, output: nowhere, terminal: true })
  process.stdout.write(question)
  const text = await rl.question('')
  rl.close()
  process.stdout.write('\n')
  return text.trim()
}
async function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const text = await rl.question(question)
  rl.close()
  return text.trim()
}

const key = process.env.STRIPE_SECRET_KEY || (await hidden('Stripe secret key (sk_test_… or sk_live_…), it stays hidden: '))
if (!/^sk_(test|live)_/.test(key)) { console.error('That is not a Stripe secret key.'); process.exit(1) }
const live = key.startsWith('sk_live_')
const owner = process.env.OWNER_EMAILS ?? (await ask('Your own Google email (always free access for you): '))

async function stripe(path, body) {
  const r = await fetch(`${process.env.STRIPE_API || 'https://api.stripe.com'}/v1/${path}`, {
    method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': STRIPE_VERSION }, body: body && new URLSearchParams(body),
  })
  const data = await r.json()
  if (!r.ok) throw new Error(`Stripe: ${data.error?.message ?? r.status}`)
  return data
}
const APP = 'french-for-pr'
const mine = (list) => list.data.find((x) => x.metadata?.app === APP)

console.log(`\n${live ? '💳 LIVE mode: real payments' : '🧪 Test mode: no real money'}`)
const product = mine(await stripe('products?active=true&limit=100')) ?? (await stripe('products', { name: 'French for PR: full course', 'metadata[app]': APP }))
for (const [plan, { amount, interval }] of Object.entries(PLANS)) {
  const lookup = lookupKey(plan)
  const found = (await stripe(`prices?active=true&lookup_keys[]=${lookup}`)).data[0]
  if (!found) await stripe('prices', { product: product.id, currency: CURRENCY, unit_amount: String(amount), 'recurring[interval]': interval, lookup_key: lookup })
  console.log(`✅ ${plan}: ${CURRENCY.toUpperCase()} ${amount / 100}${found ? ' (already there)' : ''}`)
}
// The page where customers change their card, see invoices and cancel
const portalBody = {
  'metadata[app]': APP, 'business_profile[terms_of_service_url]': `${site}/terms`, 'business_profile[privacy_policy_url]': `${site}/terms`, default_return_url: `${site}/welcome`,
  'features[invoice_history][enabled]': 'true', 'features[payment_method_update][enabled]': 'true', 'features[subscription_cancel][enabled]': 'true', 'features[subscription_cancel][mode]': 'at_period_end',
}
const oldPortal = mine(await stripe('billing_portal/configurations?active=true&limit=100'))
const portal = await stripe(`billing_portal/configurations${oldPortal ? `/${oldPortal.id}` : ''}`, portalBody)
console.log('✅ Page to manage and cancel')

// Stripe shows a webhook secret only once, so a new endpoint replaces the old one
const url = `${site}/api/stripe-webhook`
const before = (await stripe('webhook_endpoints?limit=100')).data.filter((w) => w.url === url && w.status === 'enabled')
const hook = await stripe('webhook_endpoints', { url, ...Object.fromEntries(WEBHOOK_EVENTS.map((e, i) => [`enabled_events[${i}]`, e])) })

const wrangler = (args, opt) => spawnSync('npx', ['wrangler', ...args], { encoding: 'utf8', ...opt })
const put = (name, value) => new Promise((done, fail) => {
  const p = spawn('npx', ['wrangler', 'secret', 'put', name], { stdio: ['pipe', 'ignore', 'inherit'] })
  p.on('close', (c) => (c ? fail(new Error(`Could not save ${name}. Run "npx wrangler login", publish once with "npm run paid:deploy", then run this again.`)) : done()))
  p.stdin.end(value)
})
const secrets = { STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: hook.secret, STRIPE_PORTAL: portal.id, ...(owner && { OWNER_EMAILS: owner }) }
if (dry) console.log(`(dry run) would save: ${Object.keys(secrets).join(', ')}, SESSION_SECRET`)
else {
  // A new session secret signs everybody out, so it is made only once
  const has = wrangler(['secret', 'list']).stdout ?? ''
  if (!has.includes('SESSION_SECRET')) secrets.SESSION_SECRET = randomBytes(32).toString('hex')
  for (const [name, value] of Object.entries(secrets)) { await put(name, value); console.log(`✅ Saved ${name}`) }
}
for (const w of before) await stripe(`webhook_endpoints/${w.id}`, { disabled: 'true' })
console.log(`\nReady. Open ${site}/welcome${live ? '' : ' and pay with the test card 4242 4242 4242 4242, any future date, any CVC.'}`)
