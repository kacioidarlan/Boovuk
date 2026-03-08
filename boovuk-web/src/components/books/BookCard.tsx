import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import type { Livro } from '@/types/livro'
import { splitSemicolon } from '@/lib/utils'
import { BookCover } from './BookCover'

interface BookCardProps {
  livro: Livro
  onDelete: (id: number) => void
}

export function BookCard({ livro, onDelete }: BookCardProps) {
  const navigate = useNavigate()
  const autores = splitSemicolon(livro.autores)

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (confirm(`Excluir "${livro.titulo}"?`)) {
      onDelete(livro.id!)
    }
  }

  return (
    <div
      onClick={() => navigate(`/livros/${livro.id}`)}
      className="flex gap-3 p-4 bg-slate-800/60 hover:bg-slate-800 active:scale-[0.99] transition-all cursor-pointer rounded-xl border border-slate-700/50"
    >
      <BookCover
        src={livro.fotoBase64 ?? livro.thumbnailUrl}
        alt={livro.titulo}
        className="w-14 h-20 rounded-lg shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm leading-tight line-clamp-2">{livro.titulo}</p>
        {autores.length > 0 && (
          <p className="text-slate-400 text-xs mt-1 line-clamp-1">{autores.join(', ')}</p>
        )}
        {livro.editora && (
          <p className="text-slate-500 text-xs mt-0.5 line-clamp-1">{livro.editora}</p>
        )}
      </div>
      <button
        onClick={handleDelete}
        className="text-slate-600 hover:text-red-400 active:scale-90 transition-all p-1 self-start shrink-0"
        aria-label="Excluir livro"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
