import { useQuery } from '@tanstack/react-query'
import { ExternalLink, Gamepad2, Search, Tag } from 'lucide-react'
import { clsx } from 'clsx'
import { useState, type FormEvent } from 'react'
import { ErrorState } from '@/components/ui/ErrorState'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Seo } from '@/components/ui/Seo'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDolar } from '@/hooks/useDolar'
import { formatARS, formatUSD } from '@/lib/format'
import { getDeals, getFreeGames } from '@/services/external'

function Deals() {
  const [title, setTitle] = useState('')
  const [term, setTerm] = useState('')
  const [maxPrice, setMaxPrice] = useState<number | undefined>()
  const { data: dolar } = useDolar()
  const rate = dolar?.tarjeta?.venta ?? dolar?.oficial?.venta
  const deals = useQuery({
    queryKey: ['deals', term, maxPrice],
    queryFn: () => getDeals({ title: term, maxPrice }),
    staleTime: 5 * 60 * 1000,
  })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTerm(title.trim())
  }
  return (
    <section>
      <SectionTitle title="Ofertas de PC en vivo" subtitle="Precios de Steam, GOG, Epic, Humble y más, vía CheapShark" />
      <form onSubmit={submit} className="mb-5 flex flex-wrap gap-2">
        <div className="relative min-w-60 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist/60" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Buscar un juego (ej.: Elden Ring)" className="input pl-9" aria-label="Buscar ofertas" />
        </div>
        {[5, 10, 20].map((p) => (
          <button key={p} type="button" onClick={() => setMaxPrice(maxPrice === p ? undefined : p)} className={clsx('btn', maxPrice === p ? 'bg-brand-500' : 'bg-white/5 hover:bg-white/10')}>
            Hasta USD {p}
          </button>
        ))}
        <button className="btn-primary">Buscar</button>
      </form>
      {deals.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-32" />)}</div>
      ) : deals.error ? (
        <ErrorState error={deals.error} onRetry={() => deals.refetch()} />
      ) : deals.data?.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.data.map((d) => {
            const sale = Number(d.salePrice)
            return (
              <a key={d.dealID} href={d.dealUrl} target="_blank" rel="noopener noreferrer" className="card group flex gap-4 p-4 transition hover:border-neon-400/40">
                <img src={d.thumb} alt="" loading="lazy" className="h-20 w-32 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-semibold group-hover:text-neon-300">{d.title}</p>
                  <p className="text-xs text-mist">{d.storeName ?? 'Tienda'}{d.metacriticScore !== '0' && ` · Metacritic ${d.metacriticScore}`}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold">{sale === 0 ? 'Gratis' : formatUSD(sale)}</span>
                    <span className="text-xs text-mist line-through">{formatUSD(Number(d.normalPrice))}</span>
                    <span className="chip bg-emerald-500/15 text-emerald-300">-{Math.round(Number(d.savings))}%</span>
                  </div>
                  {rate && sale > 0 && <p className="text-xs text-mist/70">≈ {formatARS(sale * rate)} con dólar tarjeta</p>}
                </div>
              </a>
            )
          })}
        </div>
      ) : (
        <p className="text-mist">No hay ofertas para esa búsqueda.</p>
      )}
    </section>
  )
}

function FreeGames() {
  const [platform, setPlatform] = useState<'all' | 'pc' | 'browser'>('all')
  const games = useQuery({ queryKey: ['free-games', platform], queryFn: () => getFreeGames(platform), staleTime: 60 * 60 * 1000 })
  return (
    <section>
      <SectionTitle title="Juegos gratis para arrancar" subtitle="Free to play populares, vía FreeToGame" />
      <div className="mb-5 flex gap-2">
        {(['all', 'pc', 'browser'] as const).map((p) => (
          <button key={p} onClick={() => setPlatform(p)} className={clsx('btn', platform === p ? 'bg-brand-500' : 'bg-white/5 hover:bg-white/10')}>
            {p === 'all' ? 'Todos' : p === 'pc' ? 'PC' : 'Navegador'}
          </button>
        ))}
      </div>
      {games.isLoading ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-56" />)}</div>
      ) : games.error ? (
        <ErrorState error={games.error} onRetry={() => games.refetch()} />
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {games.data?.map((g) => (
            <a key={g.id} href={g.game_url} target="_blank" rel="noopener noreferrer" className="card group overflow-hidden transition hover:border-neon-400/40">
              <img src={g.thumbnail} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              <div className="space-y-1 p-3">
                <p className="flex items-center gap-1 font-semibold group-hover:text-neon-300">{g.title} <ExternalLink className="size-3 opacity-60" /></p>
                <p className="line-clamp-2 text-xs text-mist">{g.short_description}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  <span className="chip bg-white/10 text-mist"><Tag className="mr-1 size-3" />{g.genre}</span>
                  <span className="chip bg-white/10 text-mist"><Gamepad2 className="mr-1 size-3" />{g.platform.replace('PC (Windows)', 'PC')}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default function Discover() {
  return (
    <div className="container-page space-y-16 pt-8">
      <Seo title="Descubrí ofertas y juegos gratis" />
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">Descubrí</h1>
        <p className="max-w-2xl text-mist">
          Datos en vivo de APIs públicas: ofertas de juegos de PC de distintas tiendas y juegos free to play. Los precios en pesos son aproximados con la cotización de DolarAPI.
        </p>
      </div>
      <Deals />
      <FreeGames />
    </div>
  )
}
