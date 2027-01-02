-- One row per person who signed in. No card details are ever stored here: Stripe keeps them.
CREATE TABLE IF NOT EXISTS users (
  sub      TEXT PRIMARY KEY,          -- Google's permanent id for the person
  email    TEXT NOT NULL,
  name     TEXT NOT NULL DEFAULT '',
  customer TEXT UNIQUE,               -- Stripe customer
  live     INTEGER NOT NULL DEFAULT 0,-- 1 = made with the live Stripe key, 0 = test mode
  status   TEXT,                      -- trialing, active, past_due, canceled … (empty = never subscribed)
  plan     TEXT,                      -- month or year
  ends     INTEGER NOT NULL DEFAULT 0,-- end of the trial or of the paid period (seconds)
  stopping INTEGER NOT NULL DEFAULT 0,-- 1 = cancelled, still open until `ends`
  checked  INTEGER NOT NULL DEFAULT 0,-- last time Stripe was asked (seconds)
  created  INTEGER NOT NULL
);
