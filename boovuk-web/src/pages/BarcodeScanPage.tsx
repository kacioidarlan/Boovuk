import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'
import { BarcodeScanner } from '@/components/scanner/BarcodeScanner'
import { searchByIsbn } from '@/services/googleBooksApi'

export function BarcodeScanPage() {
  const navigate = useNavigate()
  const [isSearching, setIsSearching] = useState(false)

  async function handleDetected(isbn: string) {
    setIsSearching(true)
    try {
      const livro = await searchByIsbn(isbn)
      navigate('/livros/novo', { state: { livro } })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'ISBN não encontrado')
      navigate('/isbn')
    } finally {
      setIsSearching(false)
    }
  }

  function handleError(message: string) {
    toast.error(message)
    navigate(-1)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="flex-1 text-white font-semibold text-sm">Digitalizar ISBN</span>
      </div>

      <div className="p-4 space-y-4">
        {isSearching ? (
          <div className="flex flex-col items-center justify-center aspect-[3/4] gap-4">
            <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
            <p className="text-slate-400 text-sm">Buscando livro...</p>
          </div>
        ) : (
          <BarcodeScanner onDetected={handleDetected} onError={handleError} />
        )}

        <p className="text-slate-500 text-xs text-center">
          Requer câmera e conexão com a internet
        </p>
      </div>
    </div>
  )
}
