import Dexie, { type Table } from 'dexie'
import type { Livro } from '@/types/livro'

export class BoovukDatabase extends Dexie {
  livros!: Table<Livro>

  constructor() {
    super('BoovukDB')
    this.version(1).stores({
      livros: '++id, titulo, dataCadastro, isbn13, isbn10',
    })
  }
}

export const db = new BoovukDatabase()
