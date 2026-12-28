import { useQuery } from '@tanstack/react-query'
import { CheckCircle2, PackageSearch } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Seo } from '@/components/ui/Seo'
import { PageLoader } from '@/components/ui/Spinner'
import { formatARS, formatDate } from '@/lib/format'
import { fetchOrder, PAYMENT_LABEL, STATUS_LABEL } from '@/services/orders'

export default function OrderDetail() {
  const { id } = useParams()
  const location = useLocation()
  const justPlaced = Boolean((location.state as { justPlaced?: boolean } | null)?.justPlaced)
  const { data: order, isLoading, error } = useQuery({ queryKey: ['orders', 'one', id], queryFn: () => fetchOrder(Number(id)) })

  if (isLoading) return <PageLoader />
  if (error) return <div className="container-page pt-10"><ErrorState error={error} /></div>
  if (!order)
    return (
      <div className="container-page pt-10">
        <EmptyState icon={PackageSearch} title="No encontramos ese pedido" />
      </div>
    )
  const status = STATUS_LABEL[order.status]
  return (
    <div className="container-page max-w-3xl pt-8">
      <Seo title={`Pedido #${order.id}`} />
      {justPlaced && (
        <div className="card mb-6 flex items-center gap-4 border-emerald-400/30 p-6 animate-fade-in">
          <CheckCircle2 className="size-10 shrink-0 text-emerald-300" />
          <div>
            <h1 className="text-3xl font-bold">¡Gracias por tu compra!</h1>
            <p className="text-mist">Registramos tu pedido #{order.id}. Te vamos a contactar para coordinar el pago y la entrega.</p>
          </div>
        </div>
      )}
      <div className="card space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Pedido #{order.id}</h2>
            <p className="text-sm text-mist">{formatDate(order.created_at)} · {PAYMENT_LABEL[order.payment_method] ?? order.payment_method}</p>
          </div>
          <span className={`chip ${status.className}`}>{status.label}</span>
        </div>
        <ul className="divide-y divide-white/10">
          {order.items?.map((i) => (
            <li key={i.id} className="flex justify-between gap-4 py-3 text-sm">
              <span>{i.quantity} × {i.name}</span>
              <span className="font-semibold">{formatARS(i.unit_price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-white/10 pt-4">
          <span className="text-mist">Total</span>
          <span className="font-display text-3xl font-bold">{formatARS(order.total)}</span>
        </div>
        <div className="rounded-xl bg-white/5 p-4 text-sm text-mist">
          <p className="font-semibold text-white">Envío a</p>
          <p>{order.shipping.full_name} · {order.shipping.phone}</p>
          <p>{order.shipping.address}, {order.shipping.city}, {order.shipping.province} ({order.shipping.zip})</p>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <Link to="/cuenta/pedidos" className="btn-ghost">Ver mis pedidos</Link>
        <Link to="/productos" className="btn-primary">Seguir comprando</Link>
      </div>
    </div>
  )
}
