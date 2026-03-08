import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, CameraOff, Hash } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'
import { BarcodeScanner } from '@/components/scanner/BarcodeScanner'
import { searchByIsbn } from '@/services/googleBooksApi'

export function BarcodeScanPage() {
  const navigate = useNavigate()
  const [isSearching, setIsSearching] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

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

  // Exibe erro inline em vez de navegar para trás automaticamente
  function handleError(message: string) {
    setCameraError(message)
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
        {cameraError ? (
          /* Estado de erro de câmera — usuário pode ir para ISBN manual */
          <div className="flex flex-col items-center justify-center aspect-[3/4] gap-5 text-center">
            <div className="bg-slate-800 rounded-full p-6">
              <CameraOff className="w-10 h-10 text-slate-500" />
            </div>
            <div>
              <p className="text-slate-300 font-medium">Câmera indisponível</p>
              <p className="text-slate-500 text-sm mt-1 max-w-xs">{cameraError}</p>
            </div>
            <button
              onClick={() => navigate('/isbn')}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
            >
              <Hash className="w-4 h-4" />
              Digitar ISBN manualmente
            </button>
          </div>
        ) : isSearching ? (
          <div className="flex flex-col items-center justify-center aspect-[3/4] gap-4">
            <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
            <p className="text-slate-400 text-sm">Buscando livro...</p>
          </div>
        ) : (
          <BarcodeScanner onDetected={handleDetected} onError={handleError} />
        )}

        {!cameraError && (
          <p className="text-slate-500 text-xs text-center">
            Requer câmera e conexão com a internet
          </p>
        )}
      </div>
    </div>
  )
}
