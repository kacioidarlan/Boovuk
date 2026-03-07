import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { BookOpen, Plus, Scan, Hash } from 'lucide-react'
import { useBookStore } from '@/store/bookStore'

export function AppShell() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAddSheetOpen, setAddSheetOpen } = useBookStore()

  const isHome = location.pathname === '/'

  return (
    <div className="flex flex-col min-h-screen max-w-lg mx-auto relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <BookOpen className="text-blue-400 w-6 h-6 shrink-0" />
        <h1 className="text-lg font-bold text-white tracking-tight">Boovuk</h1>
        {isHome && (
          <button
            onClick={() => setAddSheetOpen(true)}
            className="ml-auto bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all text-white rounded-full p-2"
            aria-label="Adicionar livro"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Sheet — substitui UIActionSheet com 3 opções */}
      {isAddSheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setAddSheetOpen(false)}
          />
          <div className="relative bg-slate-900 rounded-t-2xl border-t border-slate-700 p-6 pb-10 space-y-3 animate-slide-up">
            <p className="text-center text-sm text-slate-400 mb-4 font-medium uppercase tracking-wider">
              Adicionar livro
            </p>
            <SheetOption
              icon={<Scan className="w-5 h-5" />}
              label="Digitalizar ISBN"
              description="Use a câmera para ler o código de barras"
              onClick={() => {
                setAddSheetOpen(false)
                navigate('/scanner')
              }}
            />
            <SheetOption
              icon={<Hash className="w-5 h-5" />}
              label="Digitar ISBN"
              description="Digite o código ISBN manualmente"
              onClick={() => {
                setAddSheetOpen(false)
                navigate('/isbn')
              }}
            />
            <SheetOption
              icon={<BookOpen className="w-5 h-5" />}
              label="Cadastro manual"
              description="Preencha os dados do livro"
              onClick={() => {
                setAddSheetOpen(false)
                navigate('/livros/novo')
              }}
            />
            <button
              onClick={() => setAddSheetOpen(false)}
              className="w-full mt-2 py-3 text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function SheetOption({
  icon,
  label,
  description,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  description: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 bg-slate-800 hover:bg-slate-700 active:scale-[0.98] transition-all rounded-xl p-4 text-left"
    >
      <span className="text-blue-400 bg-blue-900/40 rounded-lg p-2">{icon}</span>
      <div>
        <p className="text-white font-medium text-sm">{label}</p>
        <p className="text-slate-400 text-xs mt-0.5">{description}</p>
      </div>
    </button>
  )
}
