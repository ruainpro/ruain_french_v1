// All word lists shown on the Word lists page (/lists). Add a list: create a file like animals.ts and add it here.
import { animalList, type VocabList } from './animals'

export const vocabLists: VocabList[] = [animalList]

export const getList = (id: string) => vocabLists.find((l) => l.id === id)
