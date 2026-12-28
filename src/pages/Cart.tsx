import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Seo } from '@/components/ui/Seo'
import { PageLoader } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { useCartDetails } from '@/hooks/useCartDetails'
import { MAX_QTY } from '@/lib/cart'
import { formatARS, imageUrl } from '@/lib/format'

export default function Cart() {
  const { rows, total, savings, update, remove, loading, error, count } = useCartDetails()
  const { user } = useAuth()
  const navigate = useNavigate()

  if (loading) return <PageLoader />
  return (
    <div className="container-page pt-8">
      <Seo title="Carrito" />
      <h1 className="mb-6 text-4xl font-bold">Tu carrito</h1>
      {error ? (
        <ErrorState error={error} />
      ) : rows.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Tu carrito está vacío">
          <p>Sumá juegos, consolas o gift cards y volvé por acá.</p>
          <Link to="/productos" className="btn-primary mt-4">Explorar productos</Link>
        </EmptyState>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <ul className="space-y-3">
            {rows.map(({ product, quantity, unit, subtotal }) => {
              const limit = Math.min(product.stock, MAX_QTY)
              return (
                <li key={product.id} className="card flex gap-4 p-4 animate-fade-in">
                  <Link to={`/producto/${product.slug}`} className="shrink-0 overflow-hidden rounded-xl bg-white">
                    <img src={imageUrl(product.image)} alt={product.name} className="size-24 object-contain p-2" />
                  </Link>
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <Link to={`/producto/${product.slug}`} className="line-clamp-2 font-semibold hover:text-neon-300">{product.name}</Link>
                      <p className="text-sm text-mist">{formatARS(unit)} c/u{product.discount > 0 && ` · ${product.discount}% OFF`}</p>
                      {quantity > product.stock && <p className="text-xs text-red-300">Solo quedan {product.stock}</p>}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-xl border border-white/15">
                        <button className="p-2.5 disabled:opacity-40" onClick={() => update(product.id, quantity - 1, product.stock)} aria-label="Restar uno"><Minus className="size-4" /></button>
                        <span className="w-8 text-center font-semibold">{quantity}</span>
                        <button className="p-2.5 disabled:opacity-40" disabled={quantity >= limit} onClick={() => update(product.id, quantity + 1, product.stock)} aria-label="Sumar uno"><Plus className="size-4" /></button>
                      </div>
                      <p className="w-28 text-right font-display text-xl font-bold">{formatARS(subtotal)}</p>
                      <button onClick={() => remove(product.id)} className="text-mist hover:text-red-300" aria-label={`Quitar ${product.name}`}><Trash2 className="size-5" /></button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-32">
            <h2 className="text-2xl font-bold">Resumen</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-mist">Productos ({count})</dt><dd>{formatARS(total + savings)}</dd></div>
              {savings > 0 && <div className="flex justify-between text-emerald-300"><dt>Descuentos</dt><dd>−{formatARS(savings)}</dd></div>}
              <div className="flex justify-between"><dt className="text-mist">Envío</dt><dd className="text-emerald-300">Gratis</dd></div>
            </dl>
            <div className="flex items-end justify-between border-t border-white/10 pt-4">
              <span className="text-mist">Total</span>
              <span className="font-display text-3xl font-bold">{formatARS(total)}</span>
            </div>
            <button className="btn-primary w-full py-3" onClick={() => navigate(user ? '/checkout' : '/ingresar', { state: { from: '/checkout' } })}>
              {user ? 'Finalizar compra' : 'Ingresá para finalizar la compra'}
            </button>
            <Link to="/productos" className="block text-center text-sm text-neon-300 hover:text-neon-400">Seguir comprando</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
