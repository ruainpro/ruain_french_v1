// Quick read (/pocket): a lesson, a text and some words cut into cards for a short break.
// A deck is a list of short codes, so it can be saved and opened again at the same card:
//   l:a0/alphabet  a lesson        r:a0/au-cafe  a text        w:le chat|le chien  words
import { getLevel, LEVELS, topicKey, topicsOf } from '../data/levels'
import { GUIDE } from '../data/levels/guide'
import { moreRows } from '../data/levels/more'
import { getReading, readingsOf, readKey, type Reading } from '../data/levels/reading'
import type { Row, Text, Topic } from '../data/levels/types'
import { getList } from '../data/vocab'
import type { QuizQuestion } from '../types'
import type { Progress, SavedWord } from './store'
import { cardOf, cardOfSaved, type Card } from './vocabTrain'
import { clean, itemOf } from './wordInfo'
import { spoken } from '../components/Sound'

export type PocketCard = { seg: string; secs: number } & (
  | { k: 'title'; emoji: string; level: string; t: Text; fr: string; what?: Text }
  | { k: 'rule'; formula: string[]; how: Text[] }
  | { k: 'why'; why: Text; memo: Text }
  | { k: 'table'; rows: Row[] }
  | { k: 'say'; row: Row }
  | { k: 'wrong'; rows: Topic['wrong'] }
  | { k: 'quiz'; q: QuizQuestion }
  | { k: 'text'; r: Reading }
  | { k: 'word'; w: Card }
)
export interface Deck { segs: string[]; i: number; mins: number }

const KEY = 'fc:pocket'
export function loadDeck(): Deck | null {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return d && Array.isArray(d.segs) && cardsOf(d.segs).length ? { segs: d.segs, i: Number(d.i) || 0, mins: Number(d.mins) || 0 } : null
  } catch {
    return null
  }
}
export function saveDeck(d: Deck | null) {
  try {
    if (d) localStorage.setItem(KEY, JSON.stringify(d))
    else localStorage.removeItem(KEY)
  } catch {
    /* private mode: the deck still works, but the place is not kept */
  }
}

/** Saved when a lesson or text was read here. The lesson itself is finished by its quiz. */
export const pocketKey = (seg: string) => `pk-${seg.replace(/[:/]/g, '-')}`

const split = (seg: string) => seg.slice(2).split('/')
export function partOf(seg: string): { to: string; t: Text; emoji: string; kind: 'l' | 'r' } | undefined {
  const [level, id] = split(seg)
  if (seg[0] === 'l') {
    const x = topicsOf(getLevel(level) ?? LEVELS[0]).find((y) => y.id === id)
    return x && { to: `/levels/${level}/${id}`, t: x, emoji: x.emoji, kind: 'l' }
  }
  const r = seg[0] === 'r' ? getReading(level, id) : undefined
  return r && { to: `/levels/${level}/reading?text=${id}`, t: r, emoji: r.emoji, kind: 'r' }
}

function segCards(seg: string, saved: SavedWord[] = []): PocketCard[] {
  if (seg[0] === 'w') {
    return seg.slice(2).split('|').flatMap((fr): PocketCard[] => {
      const mine = saved.find((w) => w.fr === fr)
      const item = itemOf(fr)
      const w = mine ? cardOfSaved(mine) : item && cardOf(item)
      return w ? [{ seg, secs: 12, k: 'word', w: { ...w, ex: w.ex.map(([f, e, n]): Row => [clean(f), clean(e), clean(n)]) } }] : []
    })
  }
  const [level, id] = split(seg)
  const code = getLevel(level)?.code ?? ''
  if (seg[0] === 'r') {
    const r = getReading(level, id)
    return r ? [{ seg, secs: 20 + r.lines.length * 7, k: 'text', r }] : []
  }
  const x = topicsOf(getLevel(level) ?? LEVELS[0]).find((y) => y.id === id)
  if (!x) return []
  const say = [...x.ex, ...moreRows(x.id).slice(0, 4)].map(([f, e, n]): Row => [clean(f), e, n])
  return [
    { seg, secs: 10, k: 'title', emoji: x.emoji, level: code, t: x, fr: x.fr, what: x.what },
    { seg, secs: 30, k: 'rule', formula: x.formula, how: x.how },
    { seg, secs: 25, k: 'why', why: x.why, memo: x.memo },
    { seg, secs: 10 + x.table.length * 4, k: 'table', rows: x.table },
    ...say.map((row): PocketCard => ({ seg, secs: 10, k: 'say', row })),
    { seg, secs: 10 + x.wrong.length * 8, k: 'wrong', rows: x.wrong },
    ...x.quiz.slice(0, 3).map((q): PocketCard => ({ seg, secs: 15, k: 'quiz', q })),
  ]
}
export const cardsOf = (segs: string[], saved?: SavedWord[]) => segs.flatMap((s) => segCards(s, saved))
export const minutesOf = (cards: PocketCard[]) => Math.max(1, Math.round(cards.reduce((n, c) => n + c.secs, 0) / 60))

/** What the voice says on a card ('' = nothing to hear) */
export function speechOf(c: PocketCard): string[] {
  if (c.k === 'title') return [spoken(c.fr)]
  if (c.k === 'table') return c.rows.map((r) => spoken(r[0]))
  if (c.k === 'say') return [spoken(c.row[0])]
  if (c.k === 'text') return c.r.lines.map((l) => spoken(l.row[0]))
  if (c.k === 'word') return [spoken(c.w.fr), ...c.w.ex.slice(0, 1).map((r) => spoken(r[0]))]
  if (c.k === 'wrong') return c.rows.map((r) => spoken(r.yes))
  return []
}

/** Lessons and texts in learning order: a text comes after every few lessons, as on the level page */
function path(): string[] {
  return LEVELS.flatMap((l) => {
    const topics = topicsOf(l)
    const texts = readingsOf(l.id)
    const out: string[] = []
    let t = 0
    topics.forEach((x, i) => {
      out.push(`l:${l.id}/${x.id}`)
      while (t < Math.floor(((i + 1) / topics.length) * texts.length)) out.push(`r:${l.id}/${texts[t++].id}`)
    })
    return [...out, ...texts.slice(t).map((r) => `r:${l.id}/${r.id}`)]
  })
}
export const isRead = (seg: string, done: Progress['done']) => {
  const [level, id] = split(seg)
  const r = seg[0] === 'r' ? getReading(level, id) : undefined
  return !!(done[pocketKey(seg)] ?? done[r ? readKey(r) : topicKey(level, id)])?.length
}

/** Words to review first, then the next lesson or text, then new words, until the break is full. */
export function plan(mins: number, progress: Progress, saved: SavedWord[], now: number): string[] {
  const goal = mins * 60
  const segs: string[] = []
  let used = 0
  const add = (seg: string) => { segs.push(seg); used += segCards(seg, saved).reduce((n, c) => n + c.secs, 0) }
  const due = saved.filter((w) => w.due <= now).sort((a, b) => a.due - b.due).slice(0, Math.min(12, Math.max(4, mins / 2)))
  if (due.length) add(`w:${due.map((w) => w.fr).join('|')}`)
  const all = path()
  // Everything read already: start again with what has no finished quiz
  const open = all.filter((s) => !isRead(s, progress.done))
  const queue = open.length ? open : all
  const known = new Set([...(progress.known ?? []), ...saved.map((w) => w.fr)])
  const level = split(queue[0])[0]
  const fresh = (GUIDE[level]?.words ?? []).flatMap((id) => getList(id)?.words ?? []).filter((w) => !known.has(w.fr) && itemOf(w.fr)?.fr === w.fr)
  let n = 0
  for (const seg of queue) {
    if (n && used >= goal * 0.75) break
    add(seg)
    n++
    if (mins >= 10 && n % 2 && fresh.length) add(`w:${fresh.splice(0, 5).map((w) => w.fr).join('|')}`)
  }
  return segs
}
