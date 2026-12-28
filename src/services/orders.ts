import { supabase } from '@/lib/supabase'
import type { Order, OrderStatus } from '@/lib/types'

const FIELDS = 'id,user_id,status,total,payment_method,shipping,created_at,items:order_items(id,product_id,name,unit_price,quantity)'

export async function fetchMyOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase.from('orders').select(FIELDS).eq('user_id', userId).order('created_at', { ascending: false })
  if (error) throw error
  return data as unknown as Order[]
}

export async function fetchOrder(id: number): Promise<Order | null> {
  const { data, error } = await supabase.from('orders').select(FIELDS).eq('id', id).maybeSingle()
  if (error) throw error
  return data as unknown as Order | null
}

export async function fetchAllOrders(): Promise<Order[]> {
  const { data, error } = await supabase.from('orders').select(FIELDS).order('created_at', { ascending: false }).limit(200)
  if (error) throw error
  return data as unknown as Order[]
}

export async function updateOrderStatus(id: number, status: OrderStatus) {
  const { error } = await supabase.from('orders').update({ status }).eq('id', id)
  if (error) throw error
}

export const STATUS_LABEL: Record<OrderStatus, { label: string; className: string }> = {
  pendiente: { label: 'Pendiente', className: 'bg-amber-400/15 text-amber-300' },
  pagada: { label: 'Pagada', className: 'bg-sky-400/15 text-sky-300' },
  enviada: { label: 'Enviada', className: 'bg-violet-400/15 text-violet-300' },
  entregada: { label: 'Entregada', className: 'bg-emerald-400/15 text-emerald-300' },
  cancelada: { label: 'Cancelada', className: 'bg-red-400/15 text-red-300' },
}

export const PAYMENT_LABEL: Record<string, string> = {
  tarjeta: 'Tarjeta',
  mercadopago: 'Mercado Pago',
  transferencia: 'Transferencia',
}
