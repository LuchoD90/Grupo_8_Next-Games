import { afterEach, describe, expect, it, vi } from 'vitest'
import { GET } from './deals.js'

afterEach(() => vi.restoreAllMocks())

describe('/api/deals', () => {
  it('limpia la respuesta, agrega el nombre de la tienda y cachea', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input)
      const body = url.includes('/stores')
        ? [{ storeID: '1', storeName: 'Steam', isActive: 1 }]
        : [{ dealID: 'abc', title: 'Hades', salePrice: '9.99', normalPrice: '24.99', savings: '60', metacriticScore: '93', steamRatingText: 'Overwhelmingly Positive', thumb: 'x', storeID: '1', extra: 'no' }]
      return new Response(JSON.stringify(body))
    })
    const res = await GET(new Request('https://x.test/api/deals?title=hades&upperPrice=10&sortBy=Hack'))
    const data = await res.json()
    expect(res.headers.get('cache-control')).toContain('s-maxage')
    expect(data[0]).toMatchObject({ title: 'Hades', storeName: 'Steam' })
    expect(data[0].extra).toBeUndefined()
    const dealsCall = String(fetchMock.mock.calls.find((c) => String(c[0]).includes('/deals'))?.[0])
    expect(dealsCall).toContain('sortBy=Deal+Rating')
    expect(dealsCall).toContain('upperPrice=10')
  })
  it('devuelve 502 si la API externa falla', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('x', { status: 500 }))
    const res = await GET(new Request('https://x.test/api/deals'))
    expect(res.status).toBe(502)
  })
})
