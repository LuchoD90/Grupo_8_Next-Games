import { json } from './_lib/http'

export function GET(): Response {
  return json({ ok: true, service: 'next-games', time: new Date().toISOString() })
}
