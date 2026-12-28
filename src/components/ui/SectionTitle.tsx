import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SectionTitle({ title, subtitle, to }: { title: string; subtitle?: string; to?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-bold">{title}</h2>
        {subtitle && <p className="mt-1 text-mist">{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-neon-300 hover:text-neon-400">
          Ver todo <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  )
}
