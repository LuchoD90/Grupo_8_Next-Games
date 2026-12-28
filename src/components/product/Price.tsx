import { clsx } from 'clsx'
import { useDolar } from '@/hooks/useDolar'
import { finalPrice, formatARS, formatUSD } from '@/lib/format'

export function Price({
  price,
  discount,
  size = 'md',
  showUsd = false,
}: {
  price: number
  discount: number
  size?: 'md' | 'lg'
  showUsd?: boolean
}) {
  const final = finalPrice(price, discount)
  const { data } = useDolar()
  const rate = data?.oficial?.venta
  return (
    <div>
      {discount > 0 && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-mist/70 line-through">{formatARS(price)}</span>
          <span className="chip bg-emerald-500/15 text-emerald-300">{discount}% OFF</span>
        </div>
      )}
      <p className={clsx('font-display font-bold text-white', size === 'lg' ? 'text-4xl' : 'text-2xl')}>{formatARS(final)}</p>
      {showUsd && rate ? (
        <p className="text-xs text-mist/80">≈ {formatUSD(final / rate)} al dólar oficial ({formatARS(rate)})</p>
      ) : null}
    </div>
  )
}
