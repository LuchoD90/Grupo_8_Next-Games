import { describe, expect, it } from 'vitest'
import { finalPrice, formatARS, initials, slugify } from './format'
import { checkoutSchema, registerSchema } from './schemas'

describe('formato', () => {
  it('calcula el precio con descuento igual que la base', () => {
    expect(finalPrice(15000, 25)).toBe(11250)
    expect(finalPrice(19999, 15)).toBe(16999)
    expect(finalPrice(1000, 200)).toBe(100)
  })
  it('formatea pesos argentinos', () => {
    expect(formatARS(25999).replace(/\s/g, ' ')).toMatch(/\$ ?25\.999/)
  })
  it('genera slugs sin acentos', () => {
    expect(slugify('Periféricos & Más!')).toBe('perifericos-mas')
  })
  it('saca iniciales', () => {
    expect(initials('Luis Dick')).toBe('LD')
    expect(initials(null)).toBe('NG')
  })
})

describe('validaciones', () => {
  it('pide contraseñas seguras y que coincidan', () => {
    const base = { full_name: 'Ana Pérez', email: 'ana@mail.com', terms: true as const }
    expect(registerSchema.safeParse({ ...base, password: 'corta', confirm: 'corta' }).success).toBe(false)
    expect(registerSchema.safeParse({ ...base, password: 'Segura123', confirm: 'Otra1234' }).success).toBe(false)
    expect(registerSchema.safeParse({ ...base, password: 'Segura123', confirm: 'Segura123' }).success).toBe(true)
  })
  it('valida el código postal argentino', () => {
    const base = { full_name: 'Ana Pérez', phone: '11 2345 6789', province: 'Córdoba', city: 'Córdoba', address: 'Av. Colón 123', payment_method: 'tarjeta' as const }
    expect(checkoutSchema.safeParse({ ...base, zip: '5000' }).success).toBe(true)
    expect(checkoutSchema.safeParse({ ...base, zip: 'C1425ABC' }).success).toBe(true)
    expect(checkoutSchema.safeParse({ ...base, zip: '12' }).success).toBe(false)
  })
})
