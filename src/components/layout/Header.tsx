import { Heart, LayoutDashboard, LogOut, Menu, Package, Search, ShoppingCart, User, X } from 'lucide-react'
import { clsx } from 'clsx'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { useCategories } from '@/hooks/useCategories'
import { initials } from '@/lib/format'

function SearchBox({ onDone }: { onDone?: () => void }) {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [value, setValue] = useState(params.get('q') ?? '')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const q = value.trim()
    navigate(q ? `/productos?q=${encodeURIComponent(q)}` : '/productos')
    onDone?.()
  }
  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mist/60" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscá juegos, consolas, notebooks…"
        aria-label="Buscar productos"
        className="input rounded-full pl-10"
      />
    </form>
  )
}

function UserMenu() {
  const { user, profile, isAdmin, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  if (!user) {
    return (
      <Link to="/ingresar" className="btn-ghost px-3">
        <User className="size-4" /> <span className="hidden sm:inline">Ingresar</span>
      </Link>
    )
  }
  const name = profile?.full_name || user.email
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1 pr-3 hover:bg-white/10"
      >
        {profile?.avatar_url ? (
          <img src={profile.avatar_url} alt="" className="size-8 rounded-full object-cover" />
        ) : (
          <span className="grid size-8 place-items-center rounded-full bg-brand-500 text-xs font-bold">{initials(name)}</span>
        )}
        <span className="hidden max-w-28 truncate text-sm font-medium md:inline">{profile?.full_name?.split(' ')[0] ?? 'Mi cuenta'}</span>
      </button>
      {open && (
        <div role="menu" className="card absolute right-0 z-50 mt-2 w-56 overflow-hidden p-1.5 shadow-2xl animate-fade-in">
          <p className="truncate px-3 py-2 text-xs text-mist">{user.email}</p>
          <MenuLink to="/cuenta" icon={User} label="Mi perfil" />
          <MenuLink to="/cuenta/pedidos" icon={Package} label="Mis pedidos" />
          <MenuLink to="/favoritos" icon={Heart} label="Favoritos" />
          {isAdmin && <MenuLink to="/admin" icon={LayoutDashboard} label="Panel de administración" />}
          <button
            onClick={() => void signOut()}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-300 hover:bg-white/5"
          >
            <LogOut className="size-4" /> Cerrar sesión
          </button>
        </div>
      )}
    </div>
  )
}

function MenuLink({ to, icon: Icon, label }: { to: string; icon: typeof User; label: string }) {
  return (
    <Link to={to} role="menuitem" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/5">
      <Icon className="size-4 text-neon-300" /> {label}
    </Link>
  )
}

export function Header() {
  const { count } = useCart()
  const { data: categories } = useCategories()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.search])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    clsx('whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition', isActive ? 'bg-white/10 text-white' : 'text-mist hover:text-white')

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center gap-3">
        <button className="btn-ghost px-2.5 lg:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Abrir menú">
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link to="/" className="shrink-0" aria-label="Next Games, inicio">
          <img src="/images/brand/next-games-nuevologo-horizontal.webp" alt="Next Games" className="h-9 w-auto" />
        </Link>
        <div className="mx-4 hidden flex-1 md:block">
          <SearchBox />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Link to="/favoritos" className="btn-ghost hidden px-3 sm:inline-flex" aria-label="Favoritos">
            <Heart className="size-4" />
          </Link>
          <Link to="/carrito" className="btn-ghost relative px-3" aria-label={`Carrito, ${count} productos`}>
            <ShoppingCart className="size-4" />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-neon-400 px-1 text-[11px] font-bold text-ink-950">
                {count}
              </span>
            )}
          </Link>
          <UserMenu />
        </div>
      </div>
      <nav className="container-page hidden h-11 items-center gap-1 overflow-x-auto lg:flex" aria-label="Categorías">
        <NavLink to="/productos" end className={navClass}>
          Todo
        </NavLink>
        {categories?.map((c) => (
          <NavLink key={c.id} to={`/productos/${c.slug}`} className={navClass}>
            {c.name}
          </NavLink>
        ))}
        <NavLink to="/ofertas" className={navClass}>
          Ofertas
        </NavLink>
        <NavLink to="/descubrir" className={navClass}>
          Descubrí
        </NavLink>
      </nav>
      {mobileOpen && (
        <div className="border-t border-white/10 bg-ink-950 lg:hidden animate-fade-in">
          <div className="container-page space-y-3 py-4">
            <SearchBox onDone={() => setMobileOpen(false)} />
            <div className="grid grid-cols-2 gap-2">
              <NavLink to="/productos" end className={navClass}>
                Todo
              </NavLink>
              {categories?.map((c) => (
                <NavLink key={c.id} to={`/productos/${c.slug}`} className={navClass}>
                  {c.name}
                </NavLink>
              ))}
              <NavLink to="/ofertas" className={navClass}>
                Ofertas
              </NavLink>
              <NavLink to="/descubrir" className={navClass}>
                Descubrí
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
