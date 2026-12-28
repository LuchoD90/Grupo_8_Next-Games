import { useQuery } from '@tanstack/react-query'
import { Flame, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CategoryIcon } from '@/components/CategoryIcon'
import { HeroCarousel } from '@/components/HeroCarousel'
import { ProductGrid } from '@/components/product/ProductCard'
import { ErrorState } from '@/components/ui/ErrorState'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Seo } from '@/components/ui/Seo'
import { ProductGridSkeleton, Skeleton } from '@/components/ui/Skeleton'
import { useCategories } from '@/hooks/useCategories'
import { fetchBanners, fetchByState } from '@/services/catalog'

export default function Home() {
  const banners = useQuery({ queryKey: ['banners'], queryFn: fetchBanners, staleTime: 30 * 60 * 1000 })
  const sale = useQuery({ queryKey: ['products', 'state', 'sale'], queryFn: () => fetchByState('sale', 8) })
  const fresh = useQuery({ queryKey: ['products', 'state', 'new'], queryFn: () => fetchByState('new', 8) })
  const categories = useCategories()

  return (
    <div className="container-page space-y-16 pt-6">
      <Seo title="Tienda gamer" />
      {banners.isLoading ? <Skeleton className="aspect-[4/3] w-full rounded-3xl sm:aspect-[1920/600]" /> : <HeroCarousel banners={banners.data ?? []} />}

      <section aria-labelledby="cats">
        <h2 id="cats" className="sr-only">Categorías</h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {categories.data?.map((c) => (
            <Link
              key={c.id}
              to={`/productos/${c.slug}`}
              className="card group flex flex-col items-center gap-2 px-2 py-5 text-center transition hover:border-neon-400/40 hover:bg-brand-600/20"
            >
              <CategoryIcon name={c.icon} className="size-7 text-neon-300 transition group-hover:scale-110" />
              <span className="text-sm font-semibold">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Ofertas imperdibles" subtitle="Descuentos reales sobre el precio de lista" to="/ofertas" />
        {sale.isLoading ? <ProductGridSkeleton count={4} /> : sale.error ? <ErrorState error={sale.error} onRetry={() => sale.refetch()} /> : <ProductGrid products={sale.data ?? []} />}
      </section>

      <section className="card relative overflow-hidden p-8 sm:p-12">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-neon-400/20 blur-3xl" />
        <div className="relative grid items-center gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <span className="chip bg-neon-400/20 text-neon-300">
              <Sparkles className="mr-1 size-3" /> Nuevo
            </span>
            <h2 className="text-4xl font-bold">Ofertas de PC en tiempo real</h2>
            <p className="text-mist">
              Comparamos precios de Steam, GOG, Epic y otras tiendas con datos en vivo de CheapShark, y te mostramos juegos free to play
              para arrancar ya.
            </p>
            <Link to="/descubrir" className="btn-primary">
              <Flame className="size-4" /> Ver ofertas en vivo
            </Link>
          </div>
          <img src="/images/brand/next-games-nuevologo.webp" alt="" className="mx-auto hidden w-56 drop-shadow-2xl md:block" />
        </div>
      </section>

      <section>
        <SectionTitle title="Recién llegados" subtitle="Lo último que entró a la tienda" to="/productos?estado=new" />
        {fresh.isLoading ? <ProductGridSkeleton count={4} /> : fresh.error ? <ErrorState error={fresh.error} onRetry={() => fresh.refetch()} /> : <ProductGrid products={fresh.data ?? []} />}
      </section>
    </div>
  )
}
