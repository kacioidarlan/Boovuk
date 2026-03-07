import { useActionState, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useBook, createLivro, updateLivro } from '@/db/hooks'
import { ImageUpload } from '@/components/forms/ImageUpload'
import type { LivroCreate } from '@/types/livro'

interface FormState {
  error: string | null
}

export function BookFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const location = useLocation()

  // Dados pré-preenchidos vindos do scanner/ISBN (via location.state)
  const prefill: Partial<LivroCreate> = location.state?.livro ?? {}

  const livro = useBook(mode === 'edit' && id ? Number(id) : undefined)
  const data = mode === 'edit' ? livro : prefill

  const [foto, setFoto] = useState<string | undefined>(
    mode === 'edit' ? livro?.fotoBase64 : prefill.fotoBase64,
  )

  // useActionState do React 19 — substitui useState(isLoading) + useState(error)
  const [state, submitAction, isPending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      const get = (key: string) => (formData.get(key) as string) ?? ''

      const payload: LivroCreate = {
        titulo: get('titulo'),
        autores: get('autores'),
        editora: get('editora'),
        isbn10: get('isbn10'),
        isbn13: get('isbn13'),
        idioma: get('idioma'),
        descricao: get('descricao'),
        categorias: get('categorias'),
        numeroPaginas: get('numeroPaginas') ? Number(get('numeroPaginas')) : null,
        rating: data && 'rating' in data ? (data as LivroCreate).rating : null,
        ratingCount: data && 'ratingCount' in data ? (data as LivroCreate).ratingCount : null,
        thumbnailUrl: data && 'thumbnailUrl' in data ? (data as LivroCreate).thumbnailUrl ?? '' : '',
        smallThumbnailUrl: data && 'smallThumbnailUrl' in data ? (data as LivroCreate).smallThumbnailUrl ?? '' : '',
        fotoBase64: foto,
        dataPublicacao: null,
      }

      if (!payload.titulo.trim()) {
        return { error: 'O título é obrigatório.' }
      }

      try {
        if (mode === 'create') {
          await createLivro(payload)
          toast.success('Livro salvo com sucesso!')
        } else {
          await updateLivro(Number(id), payload)
          toast.success('Livro atualizado!')
        }
        navigate('/')
        return { error: null }
      } catch {
        return { error: 'Erro ao salvar. Tente novamente.' }
      }
    },
    { error: null },
  )

  if (mode === 'edit' && livro === undefined) {
    return (
      <div className="flex items-center justify-center h-60">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 p-1">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="flex-1 text-white font-semibold text-sm">
          {mode === 'create' ? 'Novo livro' : 'Editar livro'}
        </span>
      </div>

      <form action={submitAction} className="p-4 space-y-5 pb-10">
        <ImageUpload value={foto} onChange={setFoto} />

        <Field label="Título *" name="titulo" defaultValue={String(data?.titulo ?? '')} required />
        <Field label="Autores" name="autores" defaultValue={String(data?.autores ?? '')} placeholder="Separados por ponto e vírgula" />
        <Field label="Editora" name="editora" defaultValue={String(data?.editora ?? '')} />

        <div className="grid grid-cols-2 gap-3">
          <Field label="ISBN-13" name="isbn13" defaultValue={String(data?.isbn13 ?? '')} inputMode="numeric" />
          <Field label="ISBN-10" name="isbn10" defaultValue={String(data?.isbn10 ?? '')} inputMode="numeric" />
        </div>

        <Field label="Páginas" name="numeroPaginas" defaultValue={data?.numeroPaginas ? String(data.numeroPaginas) : ''} inputMode="numeric" />
        <Field label="Idioma" name="idioma" defaultValue={String(data?.idioma ?? '')} placeholder="ex: pt, en" />
        <Field label="Categorias" name="categorias" defaultValue={String(data?.categorias ?? '')} placeholder="Separadas por ponto e vírgula" />
        <Field label="Descrição" name="descricao" defaultValue={String(data?.descricao ?? '')} multiline />

        {state.error && (
          <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-3 py-2">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {isPending ? 'Salvando...' : 'Salvar'}
        </button>
      </form>
    </div>
  )
}

interface FieldProps {
  label: string
  name: string
  defaultValue?: string
  placeholder?: string
  required?: boolean
  multiline?: boolean
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
}

function Field({ label, name, defaultValue, placeholder, required, multiline, inputMode }: FieldProps) {
  const base =
    'w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors'

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
        {label}
      </label>
      {multiline ? (
        <textarea
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          rows={4}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          type="text"
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          inputMode={inputMode}
          className={base}
        />
      )}
    </div>
  )
}
