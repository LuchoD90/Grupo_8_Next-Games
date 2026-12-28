import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { addToCart, countItems, mergeCarts, setQuantity } from '@/lib/cart'
import { supabase } from '@/lib/supabase'
import type { CartLine } from '@/lib/types'
import { useAuth } from './AuthContext'

const STORAGE_KEY = 'ng-cart'

interface CartValue {
  lines: CartLine[]
  count: number
  add: (productId: number, qty?: number, stock?: number) => void
  update: (productId: number, qty: number, stock?: number) => void
  remove: (productId: number) => void
  clear: () => void
  reload: () => Promise<void>
}

const CartContext = createContext<CartValue | null>(null)

function readLocal(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : []
    return Array.isArray(parsed) ? parsed.filter((l) => l.productId > 0 && l.quantity > 0) : []
  } catch {
    return []
  }
}

/**
 * Carrito híbrido: para invitados vive en localStorage; al iniciar sesión se une con el
 * de la cuenta (tabla cart_items) y desde ahí se sincroniza con Supabase.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [lines, setLines] = useState<CartLine[]>(readLocal)
  const userId = user?.id
  const syncedFor = useRef<string | null>(null)

  const loadRemote = useCallback(async (uid: string) => {
    const { data, error } = await supabase.from('cart_items').select('product_id,quantity').eq('user_id', uid)
    if (error) throw error
    return (data ?? []).map((r) => ({ productId: r.product_id as number, quantity: r.quantity as number }))
  }, [])

  // Al iniciar sesión: unir carrito local con el remoto
  useEffect(() => {
    if (!userId || syncedFor.current === userId) return
    syncedFor.current = userId
    ;(async () => {
      try {
        const remote = await loadRemote(userId)
        const local = readLocal()
        const merged = mergeCarts(remote, local)
        if (local.length) {
          await supabase
            .from('cart_items')
            .upsert(merged.map((l) => ({ user_id: userId, product_id: l.productId, quantity: l.quantity })))
          localStorage.removeItem(STORAGE_KEY)
        }
        setLines(merged)
      } catch {
        toast.error('No pudimos cargar tu carrito')
      }
    })()
  }, [userId, loadRemote])

  // Al cerrar sesión: vaciar el carrito en pantalla
  useEffect(() => {
    if (!userId && syncedFor.current) {
      syncedFor.current = null
      setLines([])
    }
  }, [userId])

  // Invitados: persistir en localStorage
  useEffect(() => {
    if (!userId) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines, userId])

  const persist = useCallback(
    async (productId: number, quantity: number) => {
      if (!userId) return
      const res =
        quantity > 0
          ? await supabase.from('cart_items').upsert({ user_id: userId, product_id: productId, quantity })
          : await supabase.from('cart_items').delete().eq('user_id', userId).eq('product_id', productId)
      if (res.error) toast.error('No se pudo guardar el carrito')
    },
    [userId],
  )

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: countItems(lines),
      add(productId, qty = 1, stock) {
        setLines((prev) => {
          const next = addToCart(prev, productId, qty, stock)
          const q = next.find((l) => l.productId === productId)?.quantity ?? 0
          void persist(productId, q)
          return next
        })
      },
      update(productId, qty, stock) {
        setLines((prev) => {
          const next = setQuantity(prev, productId, qty, stock)
          const q = next.find((l) => l.productId === productId)?.quantity ?? 0
          void persist(productId, q)
          return next
        })
      },
      remove(productId) {
        setLines((prev) => prev.filter((l) => l.productId !== productId))
        void persist(productId, 0)
      },
      clear() {
        setLines([])
      },
      async reload() {
        if (userId) setLines(await loadRemote(userId))
      },
    }),
    [lines, persist, userId, loadRemote],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
