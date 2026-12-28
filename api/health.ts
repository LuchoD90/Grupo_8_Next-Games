import { json } from './_lib/http.js'

export function GET(): Response {
  return json({ ok: true, service: 'next-games', time: new Date().toISOString() })
}
