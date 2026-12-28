import { fetchJSON, json, upstreamError } from './_lib/http.js'

interface GeoResponse<K extends string> {
  [key: string]: unknown
  provincias?: { id: string; nombre: string }[]
  localidades?: { id: string; nombre: string }[]
  _k?: K
}

/** GET /api/georef?type=provincias | type=localidades&provincia=X → API Georef (datos.gob.ar). */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const type = url.searchParams.get('type')
  try {
    if (type === 'provincias') {
      const data = await fetchJSON<GeoResponse<'p'>>('https://apis.datos.gob.ar/georef/api/provincias?campos=id,nombre&max=30')
      const list = (data.provincias ?? []).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
      return json(list, { maxAge: 86400 })
    }
    if (type === 'localidades') {
      const provincia = url.searchParams.get('provincia')?.slice(0, 80)
      if (!provincia) return json({ error: 'Falta el parámetro provincia' }, { status: 400 })
      const qs = new URLSearchParams({ provincia, campos: 'id,nombre', max: '1000', orden: 'nombre' })
      const data = await fetchJSON<GeoResponse<'l'>>(`https://apis.datos.gob.ar/georef/api/localidades?${qs}`)
      const seen = new Set<string>()
      const list = (data.localidades ?? []).filter((l) => (seen.has(l.nombre) ? false : (seen.add(l.nombre), true)))
      return json(list, { maxAge: 86400 })
    }
    return json({ error: 'type debe ser provincias o localidades' }, { status: 400 })
  } catch (e) {
    return upstreamError(e)
  }
}
