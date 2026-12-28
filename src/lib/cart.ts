import type { CartLine } from './types'

export const MAX_QTY = 20

/** Suma o resta cantidad respetando los límites; devuelve un carrito nuevo. */
export function addToCart(lines: CartLine[], productId: number, qty = 1, stock = MAX_QTY): CartLine[] {
  const limit = Math.min(stock, MAX_QTY)
  const existing = lines.find((l) => l.productId === productId)
  if (!existing) return qty > 0 && limit > 0 ? [...lines, { productId, quantity: Math.min(qty, limit) }] : lines
  return setQuantity(lines, productId, existing.quantity + qty, stock)
}

export function setQuantity(lines: CartLine[], productId: number, qty: number, stock = MAX_QTY): CartLine[] {
  const limit = Math.min(stock, MAX_QTY)
  if (qty <= 0) return lines.filter((l) => l.productId !== productId)
  return lines.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(qty, limit) } : l))
}

/** Une el carrito de invitado con el guardado en la cuenta (se queda con la mayor cantidad). */
export function mergeCarts(a: CartLine[], b: CartLine[]): CartLine[] {
  const map = new Map<number, number>()
  for (const l of [...a, ...b]) map.set(l.productId, Math.min(Math.max(map.get(l.productId) ?? 0, l.quantity), MAX_QTY))
  return [...map].map(([productId, quantity]) => ({ productId, quantity }))
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((acc, l) => acc + l.quantity, 0)
}
