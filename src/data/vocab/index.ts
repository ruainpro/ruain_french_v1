// All vocabulary lists, in study order. They appear in the Vocabulary tab (/vocabulary/<id>).
// Add a list: create it in themes.ts (or its own file) and add it here.
import { animalList, type VocabList } from './animals'
import { themeLists } from './themes'
import { moreLists } from './themes2'

const byId = Object.fromEntries([...themeLists, ...moreLists, animalList].map((l) => [l.id, l]))

/** Themes in study order, grouped as in the menu */
export const VOCAB_GROUPS: { id: string; icon: string; en: string; np: string; lists: VocabList[] }[] = [
  { id: 'start', icon: '🌱', en: 'Start here', np: 'यहाँबाट सुरु', lists: [byId.essentiels, byId.famille, byId.temps, byId['petits-mots']] },
  { id: 'daily', icon: '🏠', en: 'Daily life', np: 'दैनिक जीवन', lists: [byId.nourriture, byId.vetements, byId.objets, byId.ville, byId.services, byId.meteo, byId.sante, byId.loisirs] },
  { id: 'work', icon: '🍁', en: 'Work and Canada', np: 'काम र क्यानडा', lists: [byId.travail, byId.canada] },
  { id: 'build', icon: '🧱', en: 'Build sentences', np: 'वाक्य बनाउने', lists: [byId.verbes, byId.adjectifs, byId.connecteurs] },
  { id: 'extra', icon: '🐾', en: 'Animals', np: 'जनावर', lists: [byId.animaux] },
]
export const vocabLists: VocabList[] = VOCAB_GROUPS.flatMap((g) => g.lists)

export const getList = (id: string) => vocabLists.find((l) => l.id === id)

/** Every word in every list (for the dictionary). */
export const allListWords = vocabLists.flatMap((l) => l.words.map((w) => ({ ...w, list: l.id })))
