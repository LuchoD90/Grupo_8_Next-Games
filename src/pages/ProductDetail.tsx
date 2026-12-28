import { useQuery } from '@tanstack/react-query'
import { Heart, Minus, PackageX, Plus, Share2, ShieldCheck, ShoppingCart, Truck } from 'lucide-react'
import { clsx } from 'clsx'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Price } from '@/components/product/Price'
import { ProductGrid, StateBadge } from '@/components/product/ProductCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Seo } from '@/components/ui/Seo'
import { PageLoader } from '@/components/ui/Spinner'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/hooks/useFavorites'
import { MAX_QTY } from '@/lib/cart'
import { imageUrl } from '@/lib/format'
import { fetchProductBySlug, fetchRelated } from '@/services/catalog'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const cart = useCart()
  const fav = useFavorites()
  const [qty, setQty] = useState(1)
  const [active, setActive] = useState(0)

  const { data: product, isLoading, error, refetch } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => fetchProductBySlug(slug),
  })
  const related = useQuery({
    queryKey: ['related', product?.id],
    queryFn: () => fetchRelated(product!),
    enabled: Boolean(product),
  })

  if (isLoading) return <PageLoader />
  if (error) return <div className="container-page pt-10"><ErrorState error={error} onRetry={() => refetch()} /></div>
  if (!product)
    return (
      <div className="container-page pt-10">
        <EmptyState icon={PackageX} title="Producto no encontrado">
          <Link to="/productos" className="btn-primary mt-3">Ver catálogo</Link>
        </EmptyState>
      </div>
    )

  const gallery = [product.image, ...(product.images ?? []).map((i) => i.url)].filter(
    (v, i, arr): v is string => Boolean(v) && arr.indexOf(v) === i,
  )
  const maxQty = Math.min(product.stock, MAX_QTY)
  const outOfStock = product.stock <= 0
  const isFav = fav.isFavorite(product.id)

  const addToCart = (goToCart = false) => {
    cart.add(product.id, qty, product.stock)
    toast.success(`${qty} × ${product.name} en el carrito`)
    if (goToCart) navigate('/carrito')
  }

  return (
    <div className="container-page pt-8">
      <Seo title={product.name} description={product.description.slice(0, 150)} />
      <nav className="mb-4 text-sm text-mist" aria-label="Migas de pan">
        <Link to="/" className="hover:text-white">Inicio</Link> /{' '}
        <Link to={`/productos/${product.category?.slug ?? ''}`} className="hover:text-white">{product.category?.name}</Link> /{' '}
        <span className="text-white">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-3xl bg-white">
            <div className="absolute left-4 top-4"><StateBadge product={product} /></div>
            <img src={imageUrl(gallery[active])} alt={product.name} className="aspect-square w-full object-contain p-8 animate-fade-in" key={active} />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                  className={clsx('size-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white', i === active ? 'border-neon-400' : 'border-transparent opacity-70 hover:opacity-100')}
                >
                  <img src={imageUrl(src)} alt="" className="size-full object-contain p-1.5" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-neon-300">{product.category?.name}</p>
            <h1 className="mt-1 text-4xl font-bold leading-tight">{product.name}</h1>
          </div>
          <Price price={product.price} discount={product.discount} size="lg" showUsd />
          <p className={clsx('text-sm font-medium', outOfStock ? 'text-red-300' : product.stock < 5 ? 'text-amber-300' : 'text-emerald-300')}>
            {outOfStock ? 'Sin stock por ahora' : product.stock < 5 ? `¡Últimas ${product.stock} unidades!` : 'Stock disponible'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-white/15">
              <button className="p-3 disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Restar uno">
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
              <button className="p-3 disabled:opacity-40" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} disabled={qty >= maxQty} aria-label="Sumar uno">
                <Plus className="size-4" />
              </button>
            </div>
            <button className="btn-primary flex-1 py-3" disabled={outOfStock} onClick={() => addToCart(true)}>
              Comprar ahora
            </button>
            <button className="btn-ghost py-3" disabled={outOfStock} onClick={() => addToCart()}>
              <ShoppingCart className="size-4" /> Agregar
            </button>
            <button className="btn-ghost py-3" onClick={() => fav.toggle(product.id)} aria-pressed={isFav} aria-label="Favorito">
              <Heart className={clsx('size-4', isFav && 'fill-neon-400 text-neon-400')} />
            </button>
            <button
              className="btn-ghost py-3"
              aria-label="Compartir"
              onClick={async () => {
                const url = window.location.href
                if (navigator.share) await navigator.share({ title: product.name, url }).catch(() => undefined)
                else {
                  await navigator.clipboard.writeText(url)
                  toast.success('Link copiado')
                }
              }}
            >
              <Share2 className="size-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="card flex items-center gap-3 p-4"><Truck className="size-5 text-neon-300" /><p className="text-sm">Envío gratis a todo el país</p></div>
            <div className="card flex items-center gap-3 p-4"><ShieldCheck className="size-5 text-neon-300" /><p className="text-sm">30 días para devolverlo</p></div>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold">Descripción</h2>
            <p className="whitespace-pre-line text-mist leading-relaxed">{product.description || 'Sin descripción.'}</p>
          </div>
        </div>
      </div>

      {related.data && related.data.length > 0 && (
        <section className="mt-16">
          <SectionTitle title="También te puede gustar" to={`/productos/${product.category?.slug ?? ''}`} />
          <ProductGrid products={related.data} />
        </section>
      )}
    </div>
  )
}
