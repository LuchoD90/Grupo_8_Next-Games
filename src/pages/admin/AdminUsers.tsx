import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageLoader } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { formatDate, initials } from '@/lib/format'
import type { Profile } from '@/lib/types'
import { fetchProfiles, setRole } from '@/services/admin'

export default function AdminUsers() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: ['admin', 'users'], queryFn: fetchProfiles })
  const role = useMutation({
    mutationFn: ({ id, r }: { id: string; r: Profile['role'] }) => setRole(id, r),
    onSuccess: () => {
      toast.success('Rol actualizado')
      return qc.invalidateQueries({ queryKey: ['admin', 'users'] })
    },
    onError: () => toast.error('No se pudo cambiar el rol'),
  })
  if (isLoading) return <PageLoader />
  if (error) return <ErrorState error={error} />
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead className="border-b border-white/10 text-xs uppercase text-mist">
          <tr><th className="p-3">Usuario</th><th className="p-3">Ubicación</th><th className="p-3">Alta</th><th className="p-3">Rol</th></tr>
        </thead>
        <tbody>
          {data?.map((p) => (
            <tr key={p.id} className="border-b border-white/5 last:border-0">
              <td className="p-3">
                <div className="flex items-center gap-3">
                  {p.avatar_url ? <img src={p.avatar_url} alt="" className="size-9 rounded-full object-cover" /> : <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-xs font-bold">{initials(p.full_name ?? p.email)}</span>}
                  <div><p className="font-medium">{p.full_name ?? 'Sin nombre'}</p><p className="text-xs text-mist">{p.email}</p></div>
                </div>
              </td>
              <td className="p-3 text-mist">{[p.city, p.province].filter(Boolean).join(', ') || '—'}</td>
              <td className="p-3 text-mist">{formatDate(p.created_at)}</td>
              <td className="p-3">
                <select
                  aria-label={`Rol de ${p.email}`}
                  value={p.role}
                  disabled={p.id === user?.id}
                  onChange={(e) => role.mutate({ id: p.id, r: e.target.value as Profile['role'] })}
                  className="input w-auto py-1.5"
                >
                  <option value="user">Cliente</option>
                  <option value="admin">Administrador</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
