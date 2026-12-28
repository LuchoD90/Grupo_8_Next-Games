import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { SearchX, SlidersHorizontal, X } from 'lucide-react'
import { clsx } from 'clsx'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ProductGrid } from '@/components/product/ProductCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { Seo } from '@/components/ui/Seo'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import { useCategories } from '@/hooks/useCategories'
import type { SortOption, StateCode } from '@/lib/types'
import { fetchProducts, PAGE_SIZE } from '@/services/catalog'

const SORTS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Destacados' },
  { value: 'price-asc', label: 'Menor precio' },
  { value: 'price-desc', label: 'Mayor precio' },
  { value: 'discount', label: 'Mayor descuento' },
  { value: 'newest', label: 'Más nuevos' },
]
const STATES: { value: StateCode | ''; label: string }[] = [
  { value: '', label: 'Todos' },
  { value: 'new', label: 'Nuevos' },
  { value: 'sale', label: 'En oferta' },
]

const toNumber = (v: string | null) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined)

export default function Catalog({ fixedState }: { fixedState?: StateCode }) {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const { data: categories } = useCategories()

  const q = params.get('q') ?? ''
  const state = fixedState ?? ((params.get('estado') as StateCode | null) || undefined)
  const sort = (params.get('orden') as SortOption | null) ?? 'relevance'
  const page = toNumber(params.get('pagina')) ?? 1
  const minPrice = toNumber(params.get('min'))
  const maxPrice = toNumber(params.get('max'))

  const filters = { category, q, state, sort, page, minPrice, maxPrice }
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    placeholderData: keepPreviousData,
  })

  const current = categories?.find((c) => c.slug === category)
  const title = fixedState === 'sale' ? 'Ofertas' : q ? `Resultados para “${q}”` : (current?.name ?? 'Todos los productos')
  const totalPages = Math.ceil((data?.total ?? 0) / PAGE_SIZE)

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    if (!('pagina' in patch)) next.delete('pagina')
    setParams(next)
  }

  return (
    <div className="container-page pt-8">
      <Seo title={title} />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav className="mb-1 text-sm text-mist" aria-label="Migas de pan">
            <Link to="/" className="hover:text-white">Inicio</Link> / <Link to="/productos" className="hover:text-white">Productos</Link>
            {current && <> / <span className="text-white">{current.name}</span></>}
          </nav>
          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="text-sm text-mist">{data ? `${data.total} productos` : 'Buscando…'}</p>
        </div>
        <label className="flex items-center gap-2 text-sm text-mist">
          Ordenar por
          <select value={sort} onChange={(e) => update({ orden: e.target.value })} className="input w-auto py-2">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="card h-fit space-y-6 p-5 lg:sticky lg:top-32">
          <p className="flex items-center gap-2 font-semibold"><SlidersHorizontal className="size-4" /> Filtros</p>
          <div>
            <p className="label">Categoría</p>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              <Link to={{ pathname: fixedState ? '/ofertas' : '/productos', search: params.toString() }} className={clsx('rounded-lg px-3 py-1.5 text-sm', !category ? 'bg-brand-500' : 'bg-white/5 hover:bg-white/10')}>
                Todas
              </Link>
              {categories?.map((c) => (
                <Link key={c.id} to={{ pathname: `/productos/${c.slug}`, search: new URLSearchParams({ ...Object.fromEntries(params), ...(fixedState ? { estado: fixedState } : {}) }).toString() }} className={clsx('rounded-lg px-3 py-1.5 text-sm', category === c.slug ? 'bg-brand-500' : 'bg-white/5 hover:bg-white/10')}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          {!fixedState && (
            <div>
              <p className="label">Estado</p>
              <div className="flex flex-wrap gap-2">
                {STATES.map((s) => (
                  <button key={s.value} onClick={() => update({ estado: s.value || undefined })} className={clsx('rounded-lg px-3 py-1.5 text-sm', (state ?? '') === s.value ? 'bg-brand-500' : 'bg-white/5 hover:bg-white/10')}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              update({ min: (fd.get('min') as string) || undefined, max: (fd.get('max') as string) || undefined })
            }}
          >
            <p className="label">Precio (ARS)</p>
            <div className="flex gap-2">
              <input name="min" type="number" min={0} defaultValue={minPrice} placeholder="Mín." className="input" aria-label="Precio mínimo" />
              <input name="max" type="number" min={0} defaultValue={maxPrice} placeholder="Máx." className="input" aria-label="Precio máximo" />
            </div>
            <button className="btn-ghost mt-2 w-full">Aplicar</button>
          </form>
          {(q || minPrice || maxPrice || (state && !fixedState)) && (
            <button onClick={() => setParams(new URLSearchParams())} className="flex items-center gap-1 text-sm text-neon-300 hover:text-neon-400">
              <X className="size-4" /> Limpiar filtros
            </button>
          )}
        </aside>

        <section aria-busy={isFetching} className={clsx(isFetching && !isLoading && 'opacity-60 transition-opacity')}>
          {isLoading ? (
            <ProductGridSkeleton />
          ) : error ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : data?.items.length ? (
            <>
              <ProductGrid products={data.items} />
              <Pagination page={page} totalPages={totalPages} onChange={(p) => { update({ pagina: String(p) }); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
            </>
          ) : (
            <EmptyState icon={SearchX} title="No encontramos productos">
              Probá con otra búsqueda o sacá algunos filtros.
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  )
}
