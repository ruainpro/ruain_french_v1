// The learner's own PDF book. It is copyrighted, so it is never part of the published site:
//  - on localhost, the dev / preview server hands over books.local/guide.pdf (a folder Git ignores)
//  - anywhere else, the learner picks the file once and it stays in this browser (IndexedDB)
const DB = 'fc-book'
const open = () =>
  new Promise<IDBDatabase>((ok, no) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore('files')
    r.onsuccess = () => ok(r.result)
    r.onerror = () => no(r.error)
  })
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) {
  const db = await open()
  try {
    return await new Promise<T>((ok, no) => {
      const r = f(db.transaction('files', mode).objectStore('files'))
      r.onsuccess = () => ok(r.result)
      r.onerror = () => no(r.error)
    })
  } finally {
    db.close()
  }
}
export interface Book { name: string; blob: Blob }

const isPdf = async (b: Blob) => (await b.slice(0, 5).text()) === '%PDF-'

export async function saveBook(file: File) {
  if (!(await isPdf(file))) throw new Error('not a pdf')
  const book: Book = { name: file.name, blob: new Blob([file], { type: 'application/pdf' }) }
  await run('readwrite', (s) => s.put(book, 'book'))
  return book
}
export const removeBook = () => run('readwrite', (s) => s.delete('book'))

export async function loadBook(): Promise<Book | null> {
  const saved = await run<Book | undefined>('readonly', (s) => s.get('book')).catch(() => undefined)
  if (saved) return saved
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) return null
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}my-book.pdf`)
    const blob = new Blob([await r.blob()], { type: 'application/pdf' })
    return r.ok && (await isPdf(blob)) ? { name: 'guide.pdf', blob } : null
  } catch {
    return null
  }
}
