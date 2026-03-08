import { Camera, ImageIcon, X } from 'lucide-react'
import { resizeAndEncode } from '@/services/imageService'
import { toast } from 'sonner'

interface ImageUploadProps {
  value?: string
  onChange: (base64: string | undefined) => void
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const base64 = await resizeAndEncode(file)
      onChange(base64)
    } catch {
      toast.error('Erro ao processar imagem')
    }
    e.target.value = '' // reset para permitir re-seleção
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
        Capa
      </label>

      {value ? (
        <div className="relative w-28">
          <img src={value} alt="Capa" className="w-28 h-40 object-cover rounded-xl border border-slate-700" />
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-500 text-white rounded-full p-0.5 transition-colors"
            aria-label="Remover imagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          {/* Câmera */}
          <label className="flex flex-col items-center justify-center gap-2 w-28 h-20 bg-slate-800 hover:bg-slate-700 border border-dashed border-slate-600 rounded-xl cursor-pointer transition-colors">
            <Camera className="w-5 h-5 text-slate-400" />
            <span className="text-xs text-slate-500">Câmera</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFile}
            />
          </label>

          {/* Galeria */}
          <label className="flex flex-col items-center justify-center gap-2 w-28 h-20 bg-slate-800 hover:bg-slate-700 border border-dashed border-slate-600 rounded-xl cursor-pointer transition-colors">
            <ImageIcon className="w-5 h-5 text-slate-400" />
            <span className="text-xs text-slate-500">Galeria</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
        </div>
      )}
    </div>
  )
}
