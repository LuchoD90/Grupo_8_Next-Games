import { z } from 'zod'

export const addressSchema = z.object({
  full_name: z.string().trim().min(3, 'Ingresá tu nombre completo').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9 +()-]{8,20}$/, 'Ingresá un teléfono válido'),
  province: z.string().min(1, 'Elegí una provincia'),
  city: z.string().min(1, 'Elegí una localidad'),
  address: z.string().trim().min(5, 'Ingresá calle y número').max(120),
  zip: z
    .string()
    .trim()
    .regex(/^[A-Za-z]?\d{4}[A-Za-z]{0,3}$/, 'Código postal inválido (ej.: 1425 o C1425ABC)'),
})
export type AddressValues = z.infer<typeof addressSchema>

export const checkoutSchema = addressSchema.extend({
  payment_method: z.enum(['tarjeta', 'mercadopago', 'transferencia'], { message: 'Elegí un medio de pago' }),
  notes: z.string().max(300).optional(),
})
export type CheckoutValues = z.infer<typeof checkoutSchema>

export const loginSchema = z.object({
  email: z.email('Ingresá un email válido'),
  password: z.string().min(1, 'Ingresá tu contraseña'),
})

export const passwordRule = z
  .string()
  .min(8, 'Mínimo 8 caracteres')
  .regex(/[A-Z]/, 'Incluí al menos una mayúscula')
  .regex(/[0-9]/, 'Incluí al menos un número')

export const registerSchema = z
  .object({
    full_name: z.string().trim().min(3, 'Ingresá tu nombre').max(80),
    email: z.email('Ingresá un email válido'),
    password: passwordRule,
    confirm: z.string(),
    terms: z.literal(true, { message: 'Tenés que aceptar los términos' }),
  })
  .refine((v) => v.password === v.confirm, { message: 'Las contraseñas no coinciden', path: ['confirm'] })

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Ingresá tu nombre').max(80),
  email: z.email('Ingresá un email válido'),
  subject: z.string().trim().min(2, 'Contanos el motivo').max(120),
  message: z.string().trim().min(10, 'Escribí al menos 10 caracteres').max(2000),
})

export const productSchema = z.object({
  name: z.string().trim().min(2, 'Nombre muy corto').max(120),
  description: z.string().trim().max(4000),
  price: z.coerce.number<number>().int('Sin decimales').min(0, 'Precio inválido'),
  discount: z.coerce.number<number>().int().min(0).max(90, 'Máximo 90%'),
  stock: z.coerce.number<number>().int().min(0),
  category_id: z.coerce.number<number>().int().min(1, 'Elegí una categoría'),
  state_id: z.coerce.number<number>().int().min(1).max(3),
  visible: z.boolean(),
})
export type ProductValues = z.infer<typeof productSchema>
