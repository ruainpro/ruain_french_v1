// The only place where prices live. Amounts are in cents.
// After a change, run `npm run paid:setup` again: Stripe keeps the old price for people who already subscribed.
export const CURRENCY = 'cad'
export const TRIAL_DAYS = 7
export const PLANS = {
  month: { amount: 3000, interval: 'month' },
  year: { amount: 30000, interval: 'year' },
}
/** Name of a price inside Stripe. The amount is part of it, so a new amount gets a new price. */
export const lookupKey = (plan) => `french_${plan}_${CURRENCY}_${PLANS[plan].amount}`
/** One fixed API version, so a Stripe update cannot change the answers */
export const STRIPE_VERSION = '2025-03-31.basil'
export const WEBHOOK_EVENTS = ['checkout.session.completed', 'customer.subscription.created', 'customer.subscription.updated', 'customer.subscription.deleted', 'customer.subscription.paused', 'customer.subscription.resumed']
