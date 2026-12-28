import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Banner } from '@/lib/types'

export function HeroCarousel({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = banners.length
  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total])

  useEffect(() => {
    if (paused || total < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
    return () => clearInterval(t)
  }, [paused, total])

  if (!total) return null
  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Promociones destacadas"
      className="group relative overflow-hidden rounded-3xl border border-white/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {banners.map((b, i) => (
          <Link
            key={b.id}
            to={b.link ?? '/productos'}
            className="block w-full shrink-0"
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <picture>
              {b.mobile_image && <source media="(max-width: 640px)" srcSet={b.mobile_image} />}
              <img
                src={b.image}
                alt={b.title ?? 'Promoción'}
                className="aspect-[4/3] w-full object-cover sm:aspect-[1920/600]"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            </picture>
          </Link>
        ))}
      </div>
      {total > 1 && (
        <>
          <button
            onClick={() => go(index - 1)}
            aria-label="Anterior"
            className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/60 opacity-0 backdrop-blur transition group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Siguiente"
            className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/60 opacity-0 backdrop-blur transition group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronRight />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                onClick={() => go(i)}
                aria-label={`Ir a la promoción ${i + 1}`}
                aria-current={i === index}
                className={clsx('h-2 rounded-full transition-all', i === index ? 'w-8 bg-neon-400' : 'w-2 bg-white/50')}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
