import { useLiveQuery } from 'dexie-react-hooks'
import { db } from './database'
import type { LivroCreate, LivroUpdate } from '@/types/livro'

// READ — lista com busca reativa (espelha NSFetchedResultsController + predicate "titulo CONTAINS[cd] %@")
export function useBooks(searchQuery = '') {
  return useLiveQuery(() => {
    if (!searchQuery.trim()) {
      return db.livros.orderBy('titulo').toArray()
    }
    const q = searchQuery.toLowerCase()
    return db.livros
      .filter(l => l.titulo.toLowerCase().includes(q))
      .sortBy('titulo')
  }, [searchQuery])
}

// READ ONE
export function useBook(id: number | undefined) {
  return useLiveQuery(() => (id !== undefined ? db.livros.get(id) : undefined), [id])
}

// CREATE
export async function createLivro(data: LivroCreate): Promise<number> {
  return db.livros.add({ ...data, dataCadastro: new Date() })
}

// UPDATE
export async function updateLivro(id: number, data: LivroUpdate): Promise<void> {
  await db.livros.update(id, data)
}

// DELETE
export async function deleteLivro(id: number): Promise<void> {
  await db.livros.delete(id)
}
