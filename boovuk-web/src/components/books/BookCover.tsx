import { BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookCoverProps {
  src?: string
  alt: string
  className?: string
}

export function BookCover({ src, alt, className }: BookCoverProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn('object-cover bg-slate-800', className)}
        loading="lazy"
      />
    )
  }
  return (
    <div className={cn('flex items-center justify-center bg-slate-800', className)}>
      <BookOpen className="text-slate-600 w-1/3 h-1/3" />
    </div>
  )
}
