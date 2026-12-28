import { supabase } from '@/lib/supabase'
import type { Product, Profile } from '@/lib/types'
import type { ProductValues } from '@/lib/schemas'
import { slugify } from '@/lib/format'

export async function fetchAdminStats() {
  const [products, users, orders, messages, subs] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('orders').select('total,status,created_at'),
    supabase.from('consultations').select('id', { count: 'exact', head: true }),
    supabase.from('newsletter_subscribers').select('email', { count: 'exact', head: true }),
  ])
  const err = products.error ?? users.error ?? orders.error ?? messages.error ?? subs.error
  if (err) throw err
  const valid = (orders.data ?? []).filter((o) => o.status !== 'cancelada')
  return {
    products: products.count ?? 0,
    users: users.count ?? 0,
    orders: orders.data?.length ?? 0,
    revenue: valid.reduce((a, o) => a + (o.total as number), 0),
    messages: messages.count ?? 0,
    subscribers: subs.count ?? 0,
  }
}

export async function fetchAdminProducts(search: string): Promise<Product[]> {
  let q = supabase
    .from('products')
    .select('id,name,slug,description,price,discount,stock,image,visible,category_id,state_id,created_at,category:categories(id,name,slug),state:product_states(id,code,label)')
    .order('id', { ascending: false })
  if (search.trim()) q = q.ilike('name', `%${search.trim()}%`)
  const { data, error } = await q
  if (error) throw error
  return data as unknown as Product[]
}

export async function fetchAdminProduct(id: number) {
  const { data, error } = await supabase
    .from('products')
    .select('*,images:product_images(id,url,position)')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data as unknown as Product | null
}

export async function uploadProductImage(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
  const path = `${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from('product-images').upload(path, file, { contentType: file.type })
  if (error) throw error
  return supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl
}

export async function saveProduct(id: number | null, values: ProductValues, image: string | null, gallery: string[]) {
  const base = { ...values, image }
  let productId = id
  if (id) {
    const { error } = await supabase.from('products').update(base).eq('id', id)
    if (error) throw error
  } else {
    const slug = `${slugify(values.name)}-${Date.now().toString(36)}`
    const { data, error } = await supabase.from('products').insert({ ...base, slug }).select('id').single()
    if (error) throw error
    productId = data.id as number
  }
  const { error: delError } = await supabase.from('product_images').delete().eq('product_id', productId!)
  if (delError) throw delError
  if (gallery.length) {
    const { error } = await supabase
      .from('product_images')
      .insert(gallery.map((url, position) => ({ product_id: productId, url, position })))
    if (error) throw error
  }
  return productId!
}

export async function deleteProduct(id: number) {
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function setProductVisible(id: number, visible: boolean) {
  const { error } = await supabase.from('products').update({ visible }).eq('id', id)
  if (error) throw error
}

export async function fetchProfiles(): Promise<Profile[]> {
  const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data as Profile[]
}

export async function setRole(id: string, role: Profile['role']) {
  const { error } = await supabase.from('profiles').update({ role }).eq('id', id)
  if (error) throw error
}

export async function fetchConsultations() {
  const { data, error } = await supabase.from('consultations').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data as { id: number; name: string; email: string; subject: string; message: string; created_at: string }[]
}
