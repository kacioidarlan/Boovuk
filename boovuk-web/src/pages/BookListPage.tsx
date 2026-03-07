import { useOptimistic } from 'react'
import { BookOpen } from 'lucide-react'
import { toast } from 'sonner'
import { useBooks, deleteLivro } from '@/db/hooks'
import { useBookStore } from '@/store/bookStore'
import { BookCard } from '@/components/books/BookCard'
import { SearchBar } from '@/components/search/SearchBar'
import type { Livro } from '@/types/livro'

export function BookListPage() {
  const { searchQuery, setSearchQuery } = useBookStore()
  const books = useBooks(searchQuery) ?? []

  // useOptimistic do React 19 — remoção instantânea antes do Dexie confirmar
  const [optimisticBooks, removeOptimistic] = useOptimistic(
    books,
    (current: Livro[], idToRemove: number) => current.filter(b => b.id !== idToRemove),
  )

  async function handleDelete(id: number) {
    removeOptimistic(id)
    try {
      await deleteLivro(id)
      toast.success('Livro excluído')
    } catch {
      toast.error('Erro ao excluir livro')
    }
  }

  return (
    <div className="p-4 space-y-4">
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {optimisticBooks.length === 0 ? (
        <EmptyState hasSearch={!!searchQuery} />
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-slate-500 px-1">
            {optimisticBooks.length} {optimisticBooks.length === 1 ? 'livro' : 'livros'}
          </p>
          {optimisticBooks.map(livro => (
            <BookCard key={livro.id} livro={livro} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState({ hasSearch }: { hasSearch: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <div className="bg-slate-800 rounded-full p-6">
        <BookOpen className="w-10 h-10 text-slate-600" />
      </div>
      <div>
        <p className="text-slate-300 font-medium">
          {hasSearch ? 'Nenhum livro encontrado' : 'Sua biblioteca está vazia'}
        </p>
        <p className="text-slate-500 text-sm mt-1">
          {hasSearch
            ? 'Tente buscar por outro título'
            : 'Toque em + para adicionar seu primeiro livro'}
        </p>
      </div>
    </div>
  )
}
