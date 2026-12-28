import { clsx } from 'clsx'

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Cargando"
      className={clsx('inline-block size-5 animate-spin rounded-full border-2 border-white/20 border-t-neon-400', className)}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner className="size-10" />
    </div>
  )
}
