import { useQuery } from '@tanstack/react-query'
import { getDolar } from '@/services/external'

/** Cotización del dólar (DolarAPI) para mostrar precios aproximados en USD. */
export function useDolar() {
  return useQuery({
    queryKey: ['dolar'],
    queryFn: getDolar,
    staleTime: 10 * 60 * 1000,
    retry: 1,
    select: (quotes) => ({
      oficial: quotes.find((q) => q.casa === 'oficial'),
      blue: quotes.find((q) => q.casa === 'blue'),
      tarjeta: quotes.find((q) => q.casa === 'tarjeta'),
      all: quotes,
    }),
  })
}
