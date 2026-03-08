import { useOptimistic } from 'react'
import { BookOpen, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { useBooks, deleteLivro } from '@/db/hooks'
import { useBookStore } from '@/store/bookStore'
import { BookCard } from '@/components/books/BookCard'
import { SearchBar } from '@/components/search/SearchBar'
import type { Livro } from '@/types/livro'

export function BookListPage() {
  const { searchQuery, setSearchQuery, setAddSheetOpen } = useBookStore()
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
    <div className="flex flex-col min-h-screen">
      {/* Header da home */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <BookOpen className="text-blue-400 w-6 h-6 shrink-0" />
        <h1 className="text-lg font-bold text-white tracking-tight flex-1">Boovuk</h1>
        <button
          onClick={() => setAddSheetOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all text-white rounded-full p-2"
          aria-label="Adicionar livro"
        >
          <Plus className="w-5 h-5" />
        </button>
      </header>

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
