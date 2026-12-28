import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageLoader } from '@/components/ui/Spinner'
import { formatARS, formatDate } from '@/lib/format'
import type { OrderStatus } from '@/lib/types'
import { fetchAllOrders, PAYMENT_LABEL, STATUS_LABEL, updateOrderStatus } from '@/services/orders'

export default function AdminOrders() {
  const qc = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: ['admin', 'orders'], queryFn: fetchAllOrders })
  const status = useMutation({
    mutationFn: ({ id, s }: { id: number; s: OrderStatus }) => updateOrderStatus(id, s),
    onSuccess: () => {
      toast.success('Estado actualizado')
      return qc.invalidateQueries({ queryKey: ['admin'] })
    },
    onError: () => toast.error('No se pudo actualizar'),
  })
  if (isLoading) return <PageLoader />
  if (error) return <ErrorState error={error} />
  if (!data?.length) return <EmptyState icon={ShoppingBag} title="Todavía no hay pedidos" />
  return (
    <ul className="space-y-3">
      {data.map((o) => (
        <li key={o.id} className="card space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">Pedido #{o.id} · {o.shipping.full_name}</p>
              <p className="text-sm text-mist">{formatDate(o.created_at)} · {PAYMENT_LABEL[o.payment_method]} · {o.shipping.city}, {o.shipping.province}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold">{formatARS(o.total)}</span>
              <select
                aria-label={`Estado del pedido ${o.id}`}
                value={o.status}
                onChange={(e) => status.mutate({ id: o.id, s: e.target.value as OrderStatus })}
                className="input w-auto py-1.5"
              >
                {(Object.keys(STATUS_LABEL) as OrderStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s].label}</option>)}
              </select>
            </div>
          </div>
          <p className="text-sm text-mist">{o.items?.map((i) => `${i.quantity} × ${i.name}`).join(' · ')}</p>
        </li>
      ))}
    </ul>
  )
}
