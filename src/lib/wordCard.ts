// Open the word pop-up from anywhere. `list`: the words behind ❮ and ❯.
export interface WordAsk { fr: string; list?: string[] }
export const openWord = (fr: string, list?: string[]) => window.dispatchEvent(new CustomEvent<WordAsk>('word-card', { detail: { fr, list } }))
