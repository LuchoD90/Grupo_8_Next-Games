import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'

export function useFavorites() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const navigate = useNavigate()
  const key = ['favorites', user?.id]

  const query = useQuery({
    queryKey: key,
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from('favorites').select('product_id').eq('user_id', user!.id)
      if (error) throw error
      return new Set((data ?? []).map((r) => r.product_id as number))
    },
  })

  const toggle = useMutation({
    mutationFn: async (productId: number) => {
      const isFav = query.data?.has(productId)
      const res = isFav
        ? await supabase.from('favorites').delete().eq('user_id', user!.id).eq('product_id', productId)
        : await supabase.from('favorites').insert({ user_id: user!.id, product_id: productId })
      if (res.error) throw res.error
      return !isFav
    },
    onMutate: async (productId) => {
      await qc.cancelQueries({ queryKey: key })
      const prev = qc.getQueryData<Set<number>>(key)
      const next = new Set(prev)
      if (next.has(productId)) next.delete(productId)
      else next.add(productId)
      qc.setQueryData(key, next)
      return { prev }
    },
    onError: (_e, _id, ctx) => {
      qc.setQueryData(key, ctx?.prev)
      toast.error('No se pudo actualizar favoritos')
    },
    onSuccess: (added) => toast.success(added ? 'Agregado a favoritos' : 'Quitado de favoritos'),
    onSettled: () => qc.invalidateQueries({ queryKey: ['favorites'] }),
  })

  return {
    ids: query.data ?? new Set<number>(),
    isFavorite: (id: number) => query.data?.has(id) ?? false,
    toggle: (id: number) => {
      if (!user) {
        toast.info('Iniciá sesión para guardar favoritos')
        navigate('/ingresar')
        return
      }
      toggle.mutate(id)
    },
  }
}
