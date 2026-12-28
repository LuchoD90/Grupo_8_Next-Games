const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })
const usd = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })

export const formatARS = (value: number) => ars.format(value)
export const formatUSD = (value: number) => usd.format(value)

/** Precio final con descuento, redondeado igual que en la base (place_order). */
export function finalPrice(price: number, discount: number): number {
  const d = Math.min(Math.max(discount, 0), 90)
  return Math.round((price * (100 - d)) / 100)
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })
}

/** Las imágenes del catálogo original viven en /public; las nuevas, en Supabase Storage. */
export function imageUrl(path: string | null | undefined): string {
  if (!path) return '/images/brand/next-games-nuevologo.webp'
  return path
}

export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function initials(name: string | null | undefined): string {
  if (!name) return 'NG'
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')
}
