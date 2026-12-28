import { useQuery } from '@tanstack/react-query'
import { useCart } from '@/context/CartContext'
import { finalPrice } from '@/lib/format'
import type { Product } from '@/lib/types'
import { fetchProductsByIds } from '@/services/catalog'

export interface CartRow {
  product: Product
  quantity: number
  unit: number
  subtotal: number
}

export function useCartDetails() {
  const cart = useCart()
  const ids = cart.lines.map((l) => l.productId).sort((a, b) => a - b)
  const query = useQuery({
    queryKey: ['cart-products', ids],
    queryFn: () => fetchProductsByIds(ids),
    enabled: ids.length > 0,
  })
  const byId = new Map((query.data ?? []).map((p) => [p.id, p]))
  const rows: CartRow[] = cart.lines.flatMap((l) => {
    const product = byId.get(l.productId)
    if (!product) return []
    const unit = finalPrice(product.price, product.discount)
    return [{ product, quantity: l.quantity, unit, subtotal: unit * l.quantity }]
  })
  const listTotal = rows.reduce((a, r) => a + r.product.price * r.quantity, 0)
  const total = rows.reduce((a, r) => a + r.subtotal, 0)
  return { ...cart, rows, total, savings: listTotal - total, loading: query.isLoading && ids.length > 0, error: query.error }
}
