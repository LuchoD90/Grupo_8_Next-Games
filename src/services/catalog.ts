import { supabase } from '@/lib/supabase'
import type { Banner, Category, Product, SortOption, StateCode } from '@/lib/types'

const PRODUCT_FIELDS =
  'id,name,slug,description,price,discount,stock,image,visible,category_id,state_id,created_at,category:categories(id,name,slug),state:product_states(id,code,label)'

export const PAGE_SIZE = 12

export interface ProductFilters {
  category?: string
  q?: string
  state?: StateCode
  sort?: SortOption
  page?: number
  minPrice?: number
  maxPrice?: number
  includeHidden?: boolean
}

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from('categories').select('*').eq('active', true).order('id')
  if (error) throw error
  return data as Category[]
}

export async function fetchBanners(): Promise<Banner[]> {
  const { data, error } = await supabase.from('banners').select('*').eq('active', true).order('position')
  if (error) throw error
  return data as Banner[]
}

const STATE_IDS: Record<StateCode, number> = { normal: 1, new: 2, sale: 3 }

export async function fetchProducts(filters: ProductFilters = {}): Promise<{ items: Product[]; total: number }> {
  const page = Math.max(1, filters.page ?? 1)
  let categoryId: number | undefined
  if (filters.category) {
    const { data: cat, error: catError } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', filters.category)
      .maybeSingle()
    if (catError) throw catError
    if (!cat) return { items: [], total: 0 }
    categoryId = cat.id as number
  }

  let query = supabase.from('products').select(PRODUCT_FIELDS, { count: 'exact' })

  if (!filters.includeHidden) query = query.eq('visible', true)
  if (categoryId != null) query = query.eq('category_id', categoryId)
  if (filters.state) query = query.eq('state_id', STATE_IDS[filters.state])
  if (filters.q?.trim()) {
    const term = filters.q.trim().replace(/[%_,()]/g, ' ')
    query = query.or(`name.ilike.%${term}%,description.ilike.%${term}%`)
  }
  if (filters.minPrice != null) query = query.gte('price', filters.minPrice)
  if (filters.maxPrice != null) query = query.lte('price', filters.maxPrice)

  switch (filters.sort) {
    case 'price-asc':
      query = query.order('price', { ascending: true })
      break
    case 'price-desc':
      query = query.order('price', { ascending: false })
      break
    case 'newest':
      query = query.order('created_at', { ascending: false }).order('id', { ascending: false })
      break
    case 'discount':
      query = query.order('discount', { ascending: false })
      break
    default:
      query = query.order('state_id', { ascending: false }).order('id')
  }

  const from = (page - 1) * PAGE_SIZE
  const { data, error, count } = await query.range(from, from + PAGE_SIZE - 1)
  if (error) throw error
  return { items: (data ?? []) as unknown as Product[], total: count ?? 0 }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select(`${PRODUCT_FIELDS},images:product_images(id,url,position)`)
    .eq('slug', slug)
    .order('position', { referencedTable: 'product_images' })
    .maybeSingle()
  if (error) throw error
  return data as unknown as Product | null
}

export async function fetchProductsByIds(ids: number[]): Promise<Product[]> {
  if (ids.length === 0) return []
  const { data, error } = await supabase.from('products').select(PRODUCT_FIELDS).in('id', ids)
  if (error) throw error
  return (data ?? []) as unknown as Product[]
}

export async function fetchRelated(product: Product, limit = 4): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_FIELDS)
    .eq('category_id', product.category_id)
    .eq('visible', true)
    .neq('id', product.id)
    .limit(limit)
  if (error) throw error
  return (data ?? []) as unknown as Product[]
}

export async function fetchByState(state: StateCode, limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_FIELDS)
    .eq('visible', true)
    .eq('state_id', STATE_IDS[state])
    .order(state === 'sale' ? 'discount' : 'id', { ascending: false })
    .limit(limit)
  if (error) throw error
  return (data ?? []) as unknown as Product[]
}
