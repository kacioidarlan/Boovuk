import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, Loader2 } from 'lucide-react'
import { useIsbnSearch } from '@/hooks/useIsbnSearch'

export function IsbnInputPage() {
  const navigate = useNavigate()
  const [isbn, setIsbn] = useState('')
  const { search, isLoading } = useIsbnSearch()

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const result = await search(isbn.trim())
    if (result) {
      navigate('/livros/novo', { state: { livro: result } })
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="flex-1 text-white font-semibold text-sm">Digitar ISBN</span>
      </div>

      <div className="p-4 space-y-4">
        <p className="text-slate-400 text-sm">
          Digite o código ISBN de 10 ou 13 dígitos para buscar as informações do livro automaticamente.
        </p>

        <form onSubmit={handleSearch} className="space-y-4">
          <input
            type="text"
            inputMode="numeric"
            pattern="\d*"
            value={isbn}
            onChange={e => setIsbn(e.target.value.replace(/\D/g, ''))}
            placeholder="Ex: 9788535902778"
            maxLength={13}
            autoFocus
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-lg tracking-widest placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <button
            type="submit"
            disabled={isbn.length < 10 || isLoading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Buscando...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Buscar livro
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
