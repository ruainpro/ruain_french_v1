// All vocabulary lists, in study order. They appear in French Course › Vocabulary (/lists/<id>).
// Add a list: create it in themes.ts (or its own file) and add it here.
import { animalList, type VocabList } from './animals'
import { themeLists } from './themes'

const byId = Object.fromEntries(themeLists.map((l) => [l.id, l]))

export const vocabLists: VocabList[] = [
  byId.essentiels, byId.famille, byId.temps, byId.nourriture, byId.ville, byId.travail,
  byId.sante, byId.meteo, animalList, byId.verbes, byId.adjectifs, byId.connecteurs, byId.canada,
]

export const getList = (id: string) => vocabLists.find((l) => l.id === id)

/** Every word in every list (for the dictionary). */
export const allListWords = vocabLists.flatMap((l) => l.words.map((w) => ({ ...w, list: l.id })))
