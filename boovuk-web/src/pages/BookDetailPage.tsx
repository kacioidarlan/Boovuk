import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Pencil, Globe, Hash, BookText, Users, Building2, Languages, Tag } from 'lucide-react'
import { useBook } from '@/db/hooks'
import { splitSemicolon, formatDate } from '@/lib/utils'
import { BookCover } from '@/components/books/BookCover'
import { StarRating } from '@/components/books/StarRating'

export function BookDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const livro = useBook(id ? Number(id) : undefined)

  if (livro === undefined) {
    return <Loading />
  }
  if (livro === null) {
    return <NotFound onBack={() => navigate('/')} />
  }

  const autores = splitSemicolon(livro.autores)
  const categorias = splitSemicolon(livro.categorias)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="flex-1 text-white font-semibold text-sm truncate">{livro.titulo}</span>
        <button
          onClick={() => navigate(`/livros/${livro.id}/editar`)}
          className="text-blue-400 hover:text-blue-300 p-1"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Capa + info principal */}
        <div className="flex gap-4">
          <BookCover
            src={livro.fotoBase64 ?? livro.thumbnailUrl}
            alt={livro.titulo}
            className="w-28 h-40 rounded-xl shrink-0 shadow-2xl"
          />
          <div className="flex-1 min-w-0 space-y-1.5 pt-1">
            <h2 className="text-white font-bold text-base leading-tight">{livro.titulo}</h2>
            {autores.length > 0 && (
              <p className="text-blue-300 text-sm">{autores.join(', ')}</p>
            )}
            {livro.editora && <p className="text-slate-400 text-sm">{livro.editora}</p>}
            <StarRating rating={livro.rating} count={livro.ratingCount} />
            {livro.dataPublicacao && (
              <p className="text-slate-500 text-xs">{formatDate(livro.dataPublicacao)}</p>
            )}
          </div>
        </div>

        {/* Descrição */}
        {livro.descricao && (
          <div className="space-y-2">
            <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Sinopse</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{livro.descricao}</p>
          </div>
        )}

        {/* Detalhes */}
        <div className="space-y-2">
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider">Detalhes</h3>
          <div className="bg-slate-800/60 rounded-xl divide-y divide-slate-700/50">
            {livro.isbn13 && <DetailRow icon={<Hash />} label="ISBN-13" value={livro.isbn13} />}
            {livro.isbn10 && <DetailRow icon={<Hash />} label="ISBN-10" value={livro.isbn10} />}
            {livro.numeroPaginas && (
              <DetailRow icon={<BookText />} label="Páginas" value={String(livro.numeroPaginas)} />
            )}
            {livro.idioma && <DetailRow icon={<Languages />} label="Idioma" value={livro.idioma.toUpperCase()} />}
            {livro.editora && <DetailRow icon={<Building2 />} label="Editora" value={livro.editora} />}
            {autores.length > 0 && (
              <DetailRow icon={<Users />} label="Autores" value={autores.join(', ')} />
            )}
          </div>
        </div>

        {/* Categorias */}
        {categorias.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
              <Tag className="w-3 h-3" /> Categorias
            </h3>
            <div className="flex flex-wrap gap-2">
              {categorias.map(cat => (
                <span key={cat} className="bg-slate-800 border border-slate-700 text-slate-300 text-xs px-3 py-1 rounded-full">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {livro.thumbnailUrl && (
          <a
            href={livro.thumbnailUrl.replace(/&zoom=\d/g, '&zoom=5')}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
          >
            <Globe className="w-4 h-4" />
            Ver no Google Books
          </a>
        )}

        <p className="text-slate-600 text-xs">Cadastrado em {formatDate(livro.dataCadastro)}</p>
      </div>
    </div>
  )
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <span className="text-slate-500 w-4 h-4 shrink-0 mt-0.5 [&>svg]:w-4 [&>svg]:h-4">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-slate-500 text-xs">{label}</p>
        <p className="text-slate-200 text-sm mt-0.5">{value}</p>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div className="flex items-center justify-center h-60">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-60 gap-4">
      <p className="text-slate-400">Livro não encontrado</p>
      <button onClick={onBack} className="text-blue-400 text-sm">
        Voltar
      </button>
    </div>
  )
}
