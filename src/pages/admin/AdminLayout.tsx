import { BarChart3, Boxes, MessageSquare, ShoppingBag, Users } from 'lucide-react'
import { clsx } from 'clsx'
import { NavLink, Outlet } from 'react-router-dom'
import { Seo } from '@/components/ui/Seo'

const LINKS = [
  { to: '/admin', end: true, label: 'Resumen', icon: BarChart3 },
  { to: '/admin/productos', label: 'Productos', icon: Boxes },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ShoppingBag },
  { to: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { to: '/admin/consultas', label: 'Consultas', icon: MessageSquare },
]

export default function AdminLayout() {
  return (
    <div className="container-page pt-8">
      <Seo title="Administración" />
      <h1 className="mb-6 text-4xl font-bold">Panel de administración</h1>
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="card flex h-fit gap-1 overflow-x-auto p-2 lg:flex-col" aria-label="Administración">
          {LINKS.map(({ to, end, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => clsx('flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium', isActive ? 'bg-brand-500 text-white' : 'text-mist hover:bg-white/5 hover:text-white')}>
              <Icon className="size-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0"><Outlet /></div>
      </div>
    </div>
  )
}
