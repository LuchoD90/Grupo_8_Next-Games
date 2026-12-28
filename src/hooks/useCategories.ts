import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '@/services/catalog'

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: fetchCategories, staleTime: 60 * 60 * 1000 })
}
