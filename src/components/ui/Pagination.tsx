import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  )
  return (
    <nav aria-label="Paginación" className="mt-10 flex items-center justify-center gap-1.5">
      <button className="btn-ghost px-3" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
        <ChevronLeft className="size-4" />
      </button>
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && p - pages[i - 1]! > 1 && <span className="px-1 text-mist">…</span>}
          <button
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={clsx('btn min-w-10 px-3', p === page ? 'bg-brand-500 text-white' : 'bg-white/5 hover:bg-white/10')}
          >
            {p}
          </button>
        </span>
      ))}
      <button className="btn-ghost px-3" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Página siguiente">
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
