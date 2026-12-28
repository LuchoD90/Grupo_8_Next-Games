import { Heart, ShoppingCart } from 'lucide-react'
import { clsx } from 'clsx'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/hooks/useFavorites'
import { imageUrl } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Price } from './Price'

export function StateBadge({ product }: { product: Product }) {
  const code = product.state?.code
  if (code === 'new') return <span className="chip bg-cyan-400/90 text-ink-950">Nuevo</span>
  if (code === 'sale') return <span className="chip bg-neon-400 text-ink-950">Oferta</span>
  return null
}

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart()
  const fav = useFavorites()
  const isFav = fav.isFavorite(product.id)
  const outOfStock = product.stock <= 0

  return (
    <article className="card group relative flex flex-col overflow-hidden p-3 transition hover:-translate-y-0.5 hover:border-neon-400/40 hover:shadow-xl hover:shadow-brand-600/20 animate-fade-in">
      <div className="absolute left-5 top-5 z-10 flex gap-1.5">
        <StateBadge product={product} />
      </div>
      <button
        onClick={() => fav.toggle(product.id)}
        aria-label={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        aria-pressed={isFav}
        className="absolute right-5 top-5 z-10 grid size-9 place-items-center rounded-full bg-ink-950/70 backdrop-blur transition hover:scale-110"
      >
        <Heart className={clsx('size-4', isFav ? 'fill-neon-400 text-neon-400' : 'text-white')} />
      </button>
      <Link to={`/producto/${product.slug}`} className="block overflow-hidden rounded-xl bg-white">
        <img
          src={imageUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className="aspect-square w-full object-contain p-3 transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="mt-3 flex flex-1 flex-col gap-2 px-1">
        <p className="text-xs font-medium uppercase tracking-wide text-neon-300">{product.category?.name}</p>
        <Link to={`/producto/${product.slug}`} className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 hover:text-neon-300">
          {product.name}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2">
          <Price price={product.price} discount={product.discount} />
          <button
            className="btn-primary size-10 shrink-0 p-0"
            disabled={outOfStock}
            aria-label={`Agregar ${product.name} al carrito`}
            onClick={() => {
              cart.add(product.id, 1, product.stock)
              toast.success('Agregado al carrito', { description: product.name })
            }}
          >
            <ShoppingCart className="size-4" />
          </button>
        </div>
        {outOfStock && <p className="text-xs text-red-300">Sin stock</p>}
      </div>
    </article>
  )
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
