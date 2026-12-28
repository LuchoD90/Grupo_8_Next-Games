import { createClient } from '@supabase/supabase-js'
import { env } from './env'

// Si faltan las variables, se crea un cliente apuntando a un host inválido
// y la UI muestra un aviso en vez de romperse.
export const supabase = createClient(
  env.supabaseUrl || 'https://invalid.localhost',
  env.supabaseKey || 'missing-key',
  {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
  },
)
