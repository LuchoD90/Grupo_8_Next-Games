// Consumo de APIs externas a través de las funciones serverless de /api (cacheadas en el edge).

export interface DolarQuote {
  casa: string
  nombre: string
  compra: number | null
  venta: number | null
  fechaActualizacion: string
}

export interface GameDeal {
  dealID: string
  title: string
  salePrice: string
  normalPrice: string
  savings: string
  metacriticScore: string
  steamRatingText: string | null
  thumb: string
  storeID: string
  storeName?: string
  dealUrl: string
}

export interface FreeGame {
  id: number
  title: string
  thumbnail: string
  short_description: string
  genre: string
  platform: string
  publisher: string
  game_url: string
  release_date: string
}

export interface GeoItem {
  id: string
  nombre: string
}

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Error ${res.status} al consultar ${url}`)
  return (await res.json()) as T
}

export const getDolar = () => getJSON<DolarQuote[]>('/api/dolar')
export const getDeals = (params: { title?: string; maxPrice?: number; sort?: string } = {}) => {
  const sp = new URLSearchParams()
  if (params.title) sp.set('title', params.title)
  if (params.maxPrice) sp.set('upperPrice', String(params.maxPrice))
  if (params.sort) sp.set('sortBy', params.sort)
  return getJSON<GameDeal[]>(`/api/deals?${sp}`)
}
export const getFreeGames = (platform: 'all' | 'pc' | 'browser' = 'all') =>
  getJSON<FreeGame[]>(`/api/free-games?platform=${platform}`)
export const getProvinces = () => getJSON<GeoItem[]>('/api/georef?type=provincias')
export const getCities = (province: string) =>
  getJSON<GeoItem[]>(`/api/georef?type=localidades&provincia=${encodeURIComponent(province)}`)
