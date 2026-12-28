// Utilidades compartidas por las funciones serverless (no es una ruta: empieza con "_").

export function json(data: unknown, init: { status?: number; maxAge?: number } = {}): Response {
  const { status = 200, maxAge = 0 } = init
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Cache en el CDN de Vercel: sirve rápido y no satura la API externa
      'cache-control': maxAge ? `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 6}` : 'no-store',
    },
  })
}

export async function fetchJSON<T>(url: string, timeoutMs = 8000): Promise<T> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { accept: 'application/json', 'user-agent': 'NextGames/2.0 (+vercel)' },
  })
  if (!res.ok) throw new Error(`Upstream ${res.status}`)
  return (await res.json()) as T
}

export function upstreamError(e: unknown): Response {
  const message = e instanceof Error ? e.message : 'error'
  return json({ error: 'No se pudo consultar el servicio externo', detail: message }, { status: 502 })
}
