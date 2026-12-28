import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center animate-fade-in">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-600/30 text-neon-300">
        <Icon className="size-7" />
      </span>
      <h2 className="text-2xl font-bold">{title}</h2>
      {children && <div className="max-w-md text-mist">{children}</div>}
    </div>
  )
}
