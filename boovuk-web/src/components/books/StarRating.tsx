import { Star } from 'lucide-react'

export function StarRating({ rating, count }: { rating: number | null; count: number | null }) {
  if (!rating) return null
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${i < Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`}
          />
        ))}
      </div>
      <span className="text-slate-400 text-xs">
        {rating.toFixed(1)}
        {count ? ` (${count})` : ''}
      </span>
    </div>
  )
}
