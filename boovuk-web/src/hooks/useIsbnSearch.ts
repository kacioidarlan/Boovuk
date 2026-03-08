import { useState } from 'react'
import { toast } from 'sonner'
import { searchByIsbn } from '@/services/googleBooksApi'
import type { LivroCreate } from '@/types/livro'

export function useIsbnSearch() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<LivroCreate | null>(null)

  async function search(isbn: string): Promise<LivroCreate | null> {
    setIsLoading(true)
    setResult(null)
    try {
      const book = await searchByIsbn(isbn)
      setResult(book)
      return book
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao buscar ISBN')
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return { search, isLoading, result }
}
