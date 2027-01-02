// The subscription version of the site (npm run paid:build). In the normal build PAID is false and nothing here runs.
export const PAID = import.meta.env?.MODE === 'paid'

/** The installed app keeps its files for offline use. When the subscription has ended, forget them and show the account page. */
async function check() {
  let me: { open: boolean }
  try {
    const r = await fetch('/api/me', { cache: 'no-store' })
    if (!r.ok) return
    me = await r.json()
  } catch {
    return // offline: the lessons stay usable
  }
  if (me.open) return
  for (const r of (await navigator.serviceWorker?.getRegistrations()) ?? []) await r.unregister()
  if ('caches' in window) for (const k of await caches.keys()) await caches.delete(k)
  location.replace('/welcome')
}

export function guardAccess() {
  if (!PAID) return
  let last = Date.now()
  void check()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || Date.now() - last < 10 * 60_000) return
    last = Date.now()
    void check()
  })
}
