import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, ShieldCheck, Truck, CreditCard } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import { useDolar } from '@/hooks/useDolar'
import { formatARS } from '@/lib/format'
import { supabase } from '@/lib/supabase'

const schema = z.object({ email: z.email('Ingresá un email válido') })

function Newsletter() {
  const { register, handleSubmit, reset, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })
  const onSubmit = handleSubmit(async ({ email }) => {
    const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.toLowerCase() })
    if (error && error.code !== '23505') {
      toast.error('No pudimos suscribirte, probá de nuevo')
      return
    }
    toast.success(error ? 'Ya estabas suscripto' : '¡Listo! Te vamos a avisar de las ofertas')
    reset()
  })
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row" noValidate>
      <div className="flex-1">
        <input {...register('email')} type="email" placeholder="tu@email.com" aria-label="Email para el newsletter" className="input" />
        {formState.errors.email && <p className="field-error">{formState.errors.email.message}</p>}
      </div>
      <button className="btn-primary" disabled={formState.isSubmitting}>
        <Mail className="size-4" /> Suscribirme
      </button>
    </form>
  )
}

function DolarTicker() {
  const { data } = useDolar()
  if (!data?.oficial) return null
  return (
    <p className="text-xs text-mist/70">
      Dólar oficial {formatARS(data.oficial.venta ?? 0)}
      {data.blue?.venta ? ` · Blue ${formatARS(data.blue.venta)}` : ''} · Fuente: DolarAPI
    </p>
  )
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-ink-950/80">
      <div className="container-page grid gap-6 border-b border-white/10 py-8 sm:grid-cols-3">
        {[
          { icon: Truck, t: 'Envío gratis', d: 'A todo el país en 3 a 7 días hábiles' },
          { icon: CreditCard, t: 'Pagá como quieras', d: 'Tarjeta, Mercado Pago o transferencia' },
          { icon: ShieldCheck, t: 'Compra protegida', d: '30 días para cambios y devoluciones' },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-600/30 text-neon-300">
              <Icon className="size-5" />
            </span>
            <div>
              <p className="font-semibold">{t}</p>
              <p className="text-sm text-mist">{d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="space-y-3 md:col-span-2">
          <img src="/images/brand/next-games-nuevologo-horizontal.webp" alt="Next Games" className="h-10 w-auto" />
          <p className="max-w-sm text-sm text-mist">
            Videojuegos, consolas, notebooks gamer, periféricos y gift cards. Sumate al newsletter y enterate primero de las ofertas.
          </p>
          <Newsletter />
          <DolarTicker />
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold">Tienda</h3>
          <ul className="space-y-2 text-sm text-mist">
            <li><Link to="/productos" className="hover:text-white">Catálogo</Link></li>
            <li><Link to="/ofertas" className="hover:text-white">Ofertas</Link></li>
            <li><Link to="/descubrir" className="hover:text-white">Ofertas de PC y juegos gratis</Link></li>
            <li><Link to="/favoritos" className="hover:text-white">Favoritos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold">Ayuda</h3>
          <ul className="space-y-2 text-sm text-mist">
            <li><Link to="/nosotros" className="hover:text-white">Sobre nosotros</Link></li>
            <li><Link to="/preguntas-frecuentes" className="hover:text-white">Preguntas frecuentes</Link></li>
            <li><Link to="/contacto" className="hover:text-white">Contacto</Link></li>
            <li><Link to="/devoluciones" className="hover:text-white">Devoluciones</Link></li>
            <li><Link to="/terminos" className="hover:text-white">Términos y condiciones</Link></li>
            <li><Link to="/privacidad" className="hover:text-white">Privacidad</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
        <p className="text-xs text-mist/70">© {new Date().getFullYear()} Next Games · Proyecto de Luis Dick y Agustina Acosta</p>
        <div className="flex items-center gap-3 opacity-80">
          {['mercadopago', 'tarjetas', 'oca', 'andreani'].map((p) => (
            <img key={p} src={`/images/payments/${p}.webp`} alt={p} className="h-6 w-auto rounded bg-white px-1" loading="lazy" />
          ))}
        </div>
      </div>
    </footer>
  )
}
