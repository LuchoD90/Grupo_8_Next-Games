import { fetchJSON, json, upstreamError } from './_lib/http.js'

interface Deal {
  dealID: string
  title: string
  salePrice: string
  normalPrice: string
  savings: string
  metacriticScore: string
  steamRatingText: string | null
  thumb: string
  storeID: string
}
interface Store {
  storeID: string
  storeName: string
  isActive: number
}

let storesCache: { at: number; map: Map<string, string> } | null = null

async function storeNames(): Promise<Map<string, string>> {
  if (storesCache && Date.now() - storesCache.at < 6 * 3600_000) return storesCache.map
  const stores = await fetchJSON<Store[]>('https://www.cheapshark.com/api/1.0/stores')
  storesCache = { at: Date.now(), map: new Map(stores.map((s) => [s.storeID, s.storeName])) }
  return storesCache.map
}

const SORTS = new Set(['Deal Rating', 'Savings', 'Price', 'Metacritic', 'Reviews', 'Release', 'Recent'])

/** GET /api/deals?title=&upperPrice=&sortBy= → ofertas de juegos de PC (CheapShark). */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const params = new URLSearchParams({ pageSize: '24', onSale: '1' })
  const title = url.searchParams.get('title')?.slice(0, 60).trim()
  const upper = Number(url.searchParams.get('upperPrice'))
  const sortBy = url.searchParams.get('sortBy') ?? 'Deal Rating'
  if (title) params.set('title', title)
  if (upper > 0 && upper <= 100) params.set('upperPrice', String(upper))
  params.set('sortBy', SORTS.has(sortBy) ? sortBy : 'Deal Rating')
  try {
    const [deals, stores] = await Promise.all([
      fetchJSON<Deal[]>(`https://www.cheapshark.com/api/1.0/deals?${params}`),
      storeNames().catch(() => new Map<string, string>()),
    ])
    const result = deals.map((d) => ({
      dealID: d.dealID,
      title: d.title,
      salePrice: d.salePrice,
      normalPrice: d.normalPrice,
      savings: d.savings,
      metacriticScore: d.metacriticScore,
      steamRatingText: d.steamRatingText,
      thumb: d.thumb,
      storeID: d.storeID,
      storeName: stores.get(d.storeID),
      dealUrl: `https://www.cheapshark.com/redirect?dealID=${encodeURIComponent(d.dealID)}`,
    }))
    return json(result, { maxAge: 900 })
  } catch (e) {
    return upstreamError(e)
  }
}
