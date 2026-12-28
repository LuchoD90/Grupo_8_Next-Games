import { useQuery } from '@tanstack/react-query'
import { Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Seo } from '@/components/ui/Seo'
import { PageLoader } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { formatARS, formatDate } from '@/lib/format'
import { fetchMyOrders, STATUS_LABEL } from '@/services/orders'

export default function Orders() {
  const { user } = useAuth()
  const { data, isLoading, error } = useQuery({ queryKey: ['orders', user?.id], queryFn: () => fetchMyOrders(user!.id) })
  if (isLoading) return <PageLoader />
  return (
    <div className="container-page max-w-4xl pt-8">
      <Seo title="Mis pedidos" />
      <h1 className="mb-6 text-4xl font-bold">Mis pedidos</h1>
      {error ? (
        <ErrorState error={error} />
      ) : !data?.length ? (
        <EmptyState icon={Package} title="Todavía no hiciste pedidos">
          <Link to="/productos" className="btn-primary mt-3">Empezar a comprar</Link>
        </EmptyState>
      ) : (
        <ul className="space-y-3">
          {data.map((o) => (
            <li key={o.id}>
              <Link to={`/pedido/${o.id}`} className="card flex flex-wrap items-center justify-between gap-3 p-5 transition hover:border-neon-400/40">
                <div>
                  <p className="font-semibold">Pedido #{o.id}</p>
                  <p className="text-sm text-mist">{formatDate(o.created_at)} · {o.items?.reduce((a, i) => a + i.quantity, 0)} productos</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`chip ${STATUS_LABEL[o.status].className}`}>{STATUS_LABEL[o.status].label}</span>
                  <span className="font-display text-xl font-bold">{formatARS(o.total)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
