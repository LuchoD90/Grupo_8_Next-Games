import { useQuery } from '@tanstack/react-query'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductGrid } from '@/components/product/ProductCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { Seo } from '@/components/ui/Seo'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import { useFavorites } from '@/hooks/useFavorites'
import { fetchProductsByIds } from '@/services/catalog'

export default function Favorites() {
  const { ids } = useFavorites()
  const list = [...ids].sort((a, b) => a - b)
  const { data, isLoading } = useQuery({ queryKey: ['favorites-products', list], queryFn: () => fetchProductsByIds(list), enabled: list.length > 0 })
  return (
    <div className="container-page pt-8">
      <Seo title="Favoritos" />
      <h1 className="mb-6 text-4xl font-bold">Tus favoritos</h1>
      {list.length === 0 ? (
        <EmptyState icon={Heart} title="Todavía no guardaste nada">
          Tocá el corazón en cualquier producto para tenerlo a mano.
          <div><Link to="/productos" className="btn-primary mt-4">Explorar</Link></div>
        </EmptyState>
      ) : isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : (
        <ProductGrid products={(data ?? []).filter((p) => ids.has(p.id))} />
      )}
    </div>
  )
}
