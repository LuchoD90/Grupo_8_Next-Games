import { AlertTriangle } from 'lucide-react'
import { env } from '@/lib/env'

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const message = !env.configured
    ? 'Falta configurar la conexión con la base de datos (variables VITE_SUPABASE_*).'
    : error instanceof Error
      ? error.message
      : 'Ocurrió un error inesperado.'
  return (
    <div className="card flex flex-col items-center gap-3 border-red-400/30 px-6 py-10 text-center">
      <AlertTriangle className="size-8 text-red-300" />
      <p className="text-mist">{message}</p>
      {onRetry && (
        <button className="btn-ghost" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}
