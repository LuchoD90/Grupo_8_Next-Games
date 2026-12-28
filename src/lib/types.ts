export type StateCode = 'normal' | 'new' | 'sale'

export interface Category {
  id: number
  name: string
  slug: string
  icon: string | null
  active: boolean
}

export interface ProductImage {
  id: number
  url: string
  position: number
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  discount: number
  stock: number
  image: string | null
  visible: boolean
  category_id: number
  state_id: number
  created_at: string
  category?: Pick<Category, 'id' | 'name' | 'slug'> | null
  state?: { id: number; code: StateCode; label: string } | null
  images?: ProductImage[]
}

export interface Banner {
  id: number
  image: string
  mobile_image: string | null
  title: string | null
  link: string | null
  position: number
  active: boolean
}

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  phone: string | null
  province: string | null
  city: string | null
  address: string | null
  zip: string | null
  role: 'user' | 'admin'
  created_at: string
}

export interface CartLine {
  productId: number
  quantity: number
}

export type OrderStatus = 'pendiente' | 'pagada' | 'enviada' | 'entregada' | 'cancelada'
export type PaymentMethod = 'tarjeta' | 'mercadopago' | 'transferencia'

export interface OrderItem {
  id: number
  product_id: number | null
  name: string
  unit_price: number
  quantity: number
}

export interface Order {
  id: number
  user_id: string
  status: OrderStatus
  total: number
  payment_method: PaymentMethod
  shipping: Record<string, string>
  created_at: string
  items?: OrderItem[]
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'newest' | 'discount'
