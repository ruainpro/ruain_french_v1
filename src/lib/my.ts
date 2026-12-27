// "My learning": the learner's own sections, sub-sections and items. Pure helpers; the data is saved by lib/store.
export type MyKind = 'note' | 'tip' | 'remember' | 'words' | 'link' | 'video' | 'lesson'

export interface MySection { id: string; icon: string; title: string }
export interface MySub { id: string; section: string; title: string }
export interface MyItem {
  id: string
  section: string
  /** Sub-section id, or '' for General */
  sub: string
  kind: MyKind
  title: string
  /** Free text (simple Markdown) */
  body: string
  /** Example or word lines: "French = English = Nepali" */
  ex: string
  url: string
  /** Saved key of a level topic, such as lv-a1-etre (kind "lesson") */
  topic?: string
  pinned: boolean
  createdAt: number
  updatedAt: number
}
export interface MyData {
  sections: MySection[]
  subs: MySub[]
  items: MyItem[]
  /** Ready-made sections the learner has hidden */
  hidden: string[]
}

export const emptyMy = (): MyData => ({ sections: [], subs: [], items: [], hidden: [] })
export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

export const KINDS: { id: MyKind; icon: string; en: string; np: string }[] = [
  { id: 'note', icon: '📝', en: 'Note', np: 'नोट' },
  { id: 'tip', icon: '💡', en: 'Tip or trick', np: 'सुझाव वा जुक्ति' },
  { id: 'remember', icon: '🧠', en: 'Remember', np: 'सम्झने कुरा' },
  { id: 'words', icon: '🔤', en: 'Words', np: 'शब्द' },
  { id: 'video', icon: '🎬', en: 'Video', np: 'भिडियो' },
  { id: 'link', icon: '🔗', en: 'Link', np: 'लिङ्क' },
  { id: 'lesson', icon: '🎯', en: 'Lesson', np: 'पाठ' },
]
export const kindOf = (id: MyKind) => KINDS.find((k) => k.id === id) ?? KINDS[0]

const str = (v: unknown) => (typeof v === 'string' ? v : '')
const list = (v: unknown): Record<string, unknown>[] => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object' && typeof x.id === 'string') : [])

/** Repairs saved or imported data, so a damaged backup can never crash the pages. */
export function cleanMy(raw: unknown): MyData {
  const d = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const now = Date.now()
  return {
    sections: list(d.sections).map((s) => ({ id: str(s.id), icon: str(s.icon) || '📁', title: str(s.title) })),
    subs: list(d.subs).map((s) => ({ id: str(s.id), section: str(s.section), title: str(s.title) })),
    items: list(d.items).map((i) => ({
      id: str(i.id), section: str(i.section), sub: str(i.sub), kind: KINDS.some((k) => k.id === i.kind) ? (i.kind as MyKind) : 'note',
      title: str(i.title), body: str(i.body), ex: str(i.ex), url: str(i.url), topic: str(i.topic) || undefined, pinned: i.pinned === true,
      createdAt: Number(i.createdAt) || now, updatedAt: Number(i.updatedAt) || now,
    })),
    hidden: Array.isArray(d.hidden) ? d.hidden.filter((x): x is string => typeof x === 'string') : [],
  }
}

export interface Line { fr: string; en: string; np: string }
/** "le pain = bread = रोटी" → columns. Also accepts | or a tab between columns. */
export const linesOf = (ex: string): Line[] =>
  ex.split('\n').map((l) => {
    const [fr = '', en = '', np = ''] = l.split(/\s*[=|\t]\s*/).map((c) => c.trim())
    return { fr, en, np }
  }).filter((l) => l.fr)

/** Video id of any usual YouTube address, or null. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^(www|m|music)\./, '')
    const parts = u.pathname.split('/').filter(Boolean)
    let id: string | null | undefined
    if (host === 'youtu.be') id = parts[0]
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') id = parts[0] === 'watch' ? u.searchParams.get('v') : ['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}

/** One section as a Markdown file, in sub-section order. */
export function toMarkdown(title: string, subs: MySub[], items: MyItem[]) {
  const out = [`# ${title}`]
  for (const sub of [{ id: '', title: 'General' }, ...subs]) {
    const mine = items.filter((i) => i.sub === sub.id)
    if (!mine.length) continue
    out.push(`\n## ${sub.title}`)
    for (const i of mine) {
      out.push(`\n### ${kindOf(i.kind).icon} ${i.title || kindOf(i.kind).en}`)
      if (i.url) out.push(`<${i.url}>`)
      if (i.body) out.push(i.body)
      for (const l of linesOf(i.ex)) out.push(`- **${l.fr}**${l.en ? ` = ${l.en}` : ''}${l.np ? ` = ${l.np}` : ''}`)
    }
  }
  return `${out.join('\n')}\n`
}
