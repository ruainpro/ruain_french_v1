// ☆ button: adds a word to "My words" for daily review.
import type { Entry } from '../types'
import { useStore } from '../lib/store'
import { useT } from '../lib/i18n'
import Icon from './Icon'

export default function SaveWordButton({ entry, lessonId }: { entry: Entry; lessonId?: string }) {
  const { isSaved, toggleWord } = useStore()
  const t = useT()
  const saved = isSaved(entry.fr)
  return (
    <button
      onClick={() => toggleWord({ fr: entry.fr, say: entry.say, dev: entry.dev, en: entry.en, np: entry.np, lessonId })}
      aria-pressed={saved}
      aria-label={`${saved ? t('savedWord') : t('saveWord')}: ${entry.fr}`}
      title={saved ? t('savedWord') : t('saveWord')}
      className={`grid size-11 shrink-0 place-items-center rounded-full transition active:scale-95 ${saved ? 'bg-amber-100 text-amber-500 dark:bg-amber-400/15' : 'bg-fr-soft text-fr-mute hover:text-amber-500'}`}
    >
      <Icon name="star" filled={saved} />
    </button>
  )
}
