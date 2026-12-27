// Actions for "My learning" on top of the saved data in the store.
import { useMemo } from 'react'
import { READY } from '../data/myLearning'
import { newId, type MyItem } from './my'
import { useStore } from './store'

export interface AnySection { id: string; icon: string; en: string; np: string; own: boolean }

export function useMy() {
  const { my, setMy } = useStore()
  const all = useMemo<AnySection[]>(
    () => [...READY.map((s) => ({ id: s.id, icon: s.icon, en: s.en, np: s.np, own: false })), ...my.sections.map((s) => ({ id: s.id, icon: s.icon, en: s.title, np: s.title, own: true }))],
    [my.sections],
  )
  const actions = useMemo(() => ({
    addSection: (title: string, icon: string) => {
      const id = newId()
      setMy((d) => ({ ...d, sections: [...d.sections, { id, icon, title }] }))
      return id
    },
    editSection: (id: string, title: string, icon: string) => setMy((d) => ({ ...d, sections: d.sections.map((s) => (s.id === id ? { ...s, title, icon } : s)) })),
    /** Deletes an own section with everything in it */
    removeSection: (id: string) => setMy((d) => ({ ...d, sections: d.sections.filter((s) => s.id !== id), subs: d.subs.filter((s) => s.section !== id), items: d.items.filter((i) => i.section !== id) })),
    hide: (id: string, on: boolean) => setMy((d) => ({ ...d, hidden: on ? [...d.hidden.filter((x) => x !== id), id] : d.hidden.filter((x) => x !== id) })),
    addSub: (section: string, title: string) => {
      const id = newId()
      setMy((d) => ({ ...d, subs: [...d.subs, { id, section, title }] }))
      return id
    },
    renameSub: (id: string, title: string) => setMy((d) => ({ ...d, subs: d.subs.map((s) => (s.id === id ? { ...s, title } : s)) })),
    /** Items of a deleted sub-section move to General, so nothing is lost */
    removeSub: (id: string) => setMy((d) => ({ ...d, subs: d.subs.filter((s) => s.id !== id), items: d.items.map((i) => (i.sub === id ? { ...i, sub: '' } : i)) })),
    /** Swap with the neighbour above (-1) or below (1) in the same section */
    moveSub: (id: string, by: -1 | 1) => setMy((d) => {
      const me = d.subs.find((s) => s.id === id)
      const same = d.subs.filter((s) => s.section === me?.section)
      const other = same[same.findIndex((s) => s.id === id) + by]
      return me && other ? { ...d, subs: d.subs.map((s) => (s.id === me.id ? other : s.id === other.id ? me : s)) } : d
    }),
    addItem: (i: Pick<MyItem, 'section' | 'kind'> & Partial<MyItem>) => {
      const now = Date.now()
      setMy((d) => ({ ...d, items: [{ sub: '', title: '', body: '', ex: '', url: '', pinned: false, ...i, id: newId(), createdAt: now, updatedAt: now }, ...d.items] }))
    },
    editItem: (id: string, patch: Partial<MyItem>) => setMy((d) => ({ ...d, items: d.items.map((i) => (i.id === id ? { ...i, ...patch, updatedAt: Date.now() } : i)) })),
    removeItem: (id: string) => setMy((d) => ({ ...d, items: d.items.filter((i) => i.id !== id) })),
  }), [setMy])
  return { my, all, ...actions }
}
