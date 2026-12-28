import { describe, expect, it } from 'vitest'
import { addToCart, countItems, MAX_QTY, mergeCarts, setQuantity } from './cart'

describe('carrito', () => {
  it('agrega productos nuevos y suma cantidades', () => {
    let c = addToCart([], 1)
    c = addToCart(c, 1, 2)
    c = addToCart(c, 2)
    expect(c).toEqual([{ productId: 1, quantity: 3 }, { productId: 2, quantity: 1 }])
    expect(countItems(c)).toBe(4)
  })
  it('respeta el stock y el máximo por producto', () => {
    expect(addToCart([], 1, 5, 3)).toEqual([{ productId: 1, quantity: 3 }])
    expect(addToCart([], 1, 99)).toEqual([{ productId: 1, quantity: MAX_QTY }])
    expect(addToCart([], 1, 1, 0)).toEqual([])
  })
  it('quita el producto cuando la cantidad llega a cero', () => {
    expect(setQuantity([{ productId: 1, quantity: 2 }], 1, 0)).toEqual([])
  })
  it('une carritos quedándose con la mayor cantidad', () => {
    const merged = mergeCarts([{ productId: 1, quantity: 2 }], [{ productId: 1, quantity: 5 }, { productId: 3, quantity: 1 }])
    expect(merged).toEqual([{ productId: 1, quantity: 5 }, { productId: 3, quantity: 1 }])
  })
})
