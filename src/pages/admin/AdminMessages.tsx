import { useQuery } from '@tanstack/react-query'
import { MessageSquare } from 'lucide-react'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageLoader } from '@/components/ui/Spinner'
import { formatDate } from '@/lib/format'
import { fetchConsultations } from '@/services/admin'

export default function AdminMessages() {
  const { data, isLoading, error } = useQuery({ queryKey: ['admin', 'messages'], queryFn: fetchConsultations })
  if (isLoading) return <PageLoader />
  if (error) return <ErrorState error={error} />
  if (!data?.length) return <EmptyState icon={MessageSquare} title="No hay consultas" />
  return (
    <ul className="space-y-3">
      {data.map((m) => (
        <li key={m.id} className="card space-y-2 p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <p className="font-semibold">{m.subject}</p>
            <p className="text-xs text-mist">{formatDate(m.created_at)}</p>
          </div>
          <p className="text-sm text-mist">{m.name} · <a href={`mailto:${m.email}`} className="text-neon-300 underline">{m.email}</a></p>
          <p className="whitespace-pre-line text-sm">{m.message}</p>
        </li>
      ))}
    </ul>
  )
}
