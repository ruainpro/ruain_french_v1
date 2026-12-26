// "My note" on a level topic: saves while you type, and the same note is in Practice & Tools › Notes.
import { useState } from 'react'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'

export default function TopicNote({ storeKey, title, level }: { storeKey: string; title: string; level: string }) {
  const { notes, addNote, updateNote } = useStore()
  const note = notes.find((n) => n.lessonId === storeKey)
  const [id, setId] = useState(note?.id)
  const change = (body: string) => {
    if (id && notes.some((n) => n.id === id)) updateNote(id, { body })
    else if (body.trim()) setId(addNote({ lessonId: storeKey, title, body, tags: [level.toLowerCase()] }).id)
  }
  return (
    <div className="my-4 rounded-xl border-2 border-amber-400 bg-amber-50 p-3 dark:bg-amber-400/10">
      <label className="font-semibold">📝 <Bi en="My note" np="मेरो नोट" />
        <textarea value={note?.body ?? ''} onChange={(e) => change(e.target.value)} rows={4} placeholder="Write the rule in your own words · नियम आफ्नै शब्दमा लेख्नुहोस्"
          className="mt-2 w-full rounded-lg border border-fr-line bg-surface p-3 font-normal outline-none focus:border-fr-blue" />
      </label>
      <div className="text-sm text-fr-mute">{note?.body ? <>✓ <Bi en="Saved on this device" np="यो उपकरणमा सुरक्षित" /></> : <Bi en="It saves while you type." np="लेख्दालेख्दै सुरक्षित हुन्छ।" />}</div>
    </div>
  )
}
