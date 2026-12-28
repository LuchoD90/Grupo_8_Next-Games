import { useQuery } from '@tanstack/react-query'
import { Boxes, DollarSign, Mail, MessageSquare, ShoppingBag, Users } from 'lucide-react'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatARS } from '@/lib/format'
import { fetchAdminStats } from '@/services/admin'

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({ queryKey: ['admin', 'stats'], queryFn: fetchAdminStats })
  if (error) return <ErrorState error={error} />
  const cards = [
    { label: 'Ventas (sin canceladas)', value: data ? formatARS(data.revenue) : '', icon: DollarSign },
    { label: 'Pedidos', value: data?.orders, icon: ShoppingBag },
    { label: 'Productos', value: data?.products, icon: Boxes },
    { label: 'Usuarios', value: data?.users, icon: Users },
    { label: 'Consultas', value: data?.messages, icon: MessageSquare },
    { label: 'Suscriptores', value: data?.subscribers, icon: Mail },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="card flex items-center gap-4 p-5">
          <span className="grid size-12 place-items-center rounded-xl bg-brand-600/30 text-neon-300"><Icon className="size-6" /></span>
          <div>
            <p className="text-sm text-mist">{label}</p>
            {isLoading ? <Skeleton className="mt-1 h-7 w-20" /> : <p className="font-display text-3xl font-bold">{value}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
