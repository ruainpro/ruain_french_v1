// Sign in, choose a plan, and manage the subscription.
const $ = (id) => document.getElementById(id)
const buttons = [...document.querySelectorAll('[data-plan]')]
const show = (id, on) => { $(id).hidden = !on }
const say = (en, np) => { $('message').textContent = `${en} · ${np}`; show('message', true) }
const day = (s) => new Date(s * 1000).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
const get = (path) => fetch(`/api/${path}`, { cache: 'no-store' }).then((r) => r.json())
async function post(path, body = {}) {
  const r = await fetch(`/api/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(data.error ?? 'server')
  return data
}
const PROBLEMS = {
  already: ['You already have a subscription.', 'तपाईंको सदस्यता पहिल्यै छ।'],
  google: ['Google sign-in did not work. Please try again.', 'Google साइन इन भएन। फेरि प्रयास गर्नुहोस्।'],
  login: ['Please sign in first.', 'पहिले साइन इन गर्नुहोस्।'],
}
const problem = (e) => say(...(PROBLEMS[e.message] ?? ['Something went wrong. Nothing was charged. Please try again.', 'केही गडबड भयो। पैसा काटिएको छैन। फेरि प्रयास गर्नुहोस्।']))

function account(me) {
  const plan = me.plan === 'year' ? 'CA$300 a year' : 'CA$30 a month'
  const planNp = me.plan === 'year' ? 'वर्षको CA$300' : 'महिनाको CA$30'
  const end = me.ends ? day(me.ends) : ''
  const [en, np] = me.owner ? ['You are the owner. Everything is open.', 'तपाईं मालिक हुनुहुन्छ। सबै खुला छ।']
    : me.open && me.stopping ? [`Cancelled. You can use the course until ${end}.`, `रद्द भयो। ${end} सम्म चलाउन सकिन्छ।`]
    : me.open && me.status === 'trialing' ? [`Your free trial runs until ${end}. Then ${plan}, unless you cancel before.`, `निःशुल्क परीक्षण ${end} सम्म। त्यसअघि रद्द नगरे ${planNp}।`]
    : me.open ? [`Your subscription is active (${plan}). Next payment: ${end}.`, `सदस्यता चालु छ। अर्को भुक्तानी: ${end}।`]
    : ['past_due', 'unpaid', 'paused', 'incomplete'].includes(me.status) ? ['Your payment did not go through. Please update your card.', 'भुक्तानी भएन। कृपया कार्ड अद्यावधिक गर्नुहोस्।']
    : ['Your subscription has ended. Choose a plan to come back.', 'सदस्यता सकियो। फर्कन योजना छान्नुहोस्।']
  $('state').textContent = en
  $('stateNp').textContent = np
  show('enter', me.open)
  show('manage', !me.owner && !!me.status)
  show('account', me.open || !!me.status)
}

async function refresh() {
  const me = await get('me')
  show('logout', !!me.signedIn)
  $('who').textContent = me.signedIn ? me.email : ''
  show('signin', !me.signedIn)
  if (me.signedIn) account(me)
  else show('account', false)
  // Someone with a running or unpaid subscription changes it under "Manage", not with a second one
  const busy = me.signedIn && (me.open || ['past_due', 'unpaid', 'paused'].includes(me.status))
  show('plans', !busy)
  show('renews', !busy)
  show('hero', !busy)
  const trial = !me.signedIn || me.trial
  document.querySelectorAll('[data-trial]').forEach((x) => { x.hidden = !trial })
  document.querySelectorAll('[data-label]').forEach((x) => { x.textContent = trial ? 'Start 7 days free · ७ दिन निःशुल्क' : 'Subscribe · सदस्यता लिने' })
  buttons.forEach((b) => { b.disabled = false })
  return me
}

const WAIT = 'plan-wanted'
async function checkout(plan) {
  buttons.forEach((b) => { b.disabled = true })
  try {
    location.href = (await post('checkout', { plan })).url
  } catch (e) {
    problem(e)
    await refresh()
  }
}
let signedIn = false
buttons.forEach((b) => b.addEventListener('click', () => {
  if (signedIn) return checkout(b.dataset.plan)
  // Remember the choice while the person signs in
  sessionStorage.setItem(WAIT, b.dataset.plan)
  $('signTitle').textContent = 'One more step: sign in with Google'
  $('signNp').textContent = 'अब एउटै काम: Google ले साइन इन गर्नुहोस्'
  $('signin').scrollIntoView({ behavior: 'smooth', block: 'center' })
}))
$('manage').addEventListener('click', async () => { try { location.href = (await post('portal')).url } catch (e) { problem(e) } })
$('logout').addEventListener('click', async () => { try { await post('logout'); location.href = '/welcome' } catch (e) { problem(e) } })

async function onGoogle({ credential }) {
  try {
    await post('login', { credential })
    const me = await refresh()
    signedIn = true
    const plan = sessionStorage.getItem(WAIT)
    sessionStorage.removeItem(WAIT)
    if (me.open) location.href = '/'
    else if (plan && !$('plans').hidden) await checkout(plan)
  } catch (e) { problem(e) }
}

try {
  const config = await get('config')
  show('testmode', config.test)
  if (!config.ready) say('Subscriptions are not open yet. Please come back soon.', 'सदस्यता अझै खुलेको छैन। चाँडै फेरि आउनुहोस्।')
  else {
    const me = await refresh()
    signedIn = me.signedIn
    if (new URLSearchParams(location.search).has('paid') && me.open) say('Welcome! Your course is open.', 'स्वागत छ! तपाईंको कोर्स खुल्यो।')
    if (!signedIn) {
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.onload = () => {
        google.accounts.id.initialize({ client_id: config.googleClientId, callback: onGoogle })
        google.accounts.id.renderButton($('google'), { theme: 'filled_blue', size: 'large', text: 'continue_with' })
      }
      s.onerror = () => say('The Google button could not load. Check your connection or ad blocker.', 'Google बटन खुलेन। इन्टरनेट वा ad blocker जाँच्नुहोस्।')
      document.head.append(s)
    }
  }
} catch { say('The server is not answering. Please try again.', 'सर्भरले जवाफ दिएन। फेरि प्रयास गर्नुहोस्।') }
