import { fetchJSON, json, upstreamError } from './_lib/http.js'

interface Quote {
  casa: string
  nombre: string
  compra: number | null
  venta: number | null
  fechaActualizacion: string
}

/** GET /api/dolar → cotizaciones de DolarAPI (oficial, blue, tarjeta, etc.). */
export async function GET(): Promise<Response> {
  try {
    const data = await fetchJSON<Quote[]>('https://dolarapi.com/v1/dolares')
    const clean = data.map(({ casa, nombre, compra, venta, fechaActualizacion }) => ({ casa, nombre, compra, venta, fechaActualizacion }))
    return json(clean, { maxAge: 600 })
  } catch (e) {
    return upstreamError(e)
  }
}
