import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Banknote, CreditCard, Lock, Wallet } from 'lucide-react'
import { clsx } from 'clsx'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { AddressFields } from '@/components/AddressFields'
import { Seo } from '@/components/ui/Seo'
import { PageLoader, Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { useCartDetails } from '@/hooks/useCartDetails'
import { formatARS, imageUrl } from '@/lib/format'
import { checkoutSchema, type CheckoutValues } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'

const METHODS = [
  { value: 'tarjeta', label: 'Tarjeta de crédito o débito', hint: 'Hasta 12 cuotas', icon: CreditCard },
  { value: 'mercadopago', label: 'Mercado Pago', hint: 'Dinero en cuenta o tarjetas guardadas', icon: Wallet },
  { value: 'transferencia', label: 'Transferencia bancaria', hint: 'Te enviamos el CBU por mail', icon: Banknote },
] as const

export default function Checkout() {
  const { profile, user } = useAuth()
  const { rows, total, loading, clear, reload } = useCartDetails()
  const navigate = useNavigate()
  const qc = useQueryClient()

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { payment_method: 'mercadopago' },
  })
  const { register, handleSubmit, formState, watch, setValue, reset } = form

  useEffect(() => {
    if (profile)
      reset((v) => ({
        ...v,
        full_name: profile.full_name ?? '',
        phone: profile.phone ?? '',
        province: profile.province ?? '',
        city: profile.city ?? '',
        address: profile.address ?? '',
        zip: profile.zip ?? '',
      }))
  }, [profile, reset])

  if (loading) return <PageLoader />
  if (!rows.length) return <Navigate to="/carrito" replace />

  const onSubmit = handleSubmit(async ({ payment_method, notes, ...shipping }) => {
    // Asegurar que el carrito en la base coincida con lo que se ve
    await reload()
    const { data, error } = await supabase.rpc('place_order', {
      p_shipping: { ...shipping, notes: notes ?? '' },
      p_payment_method: payment_method,
    })
    if (error) {
      toast.error(error.message)
      return
    }
    // Guardar la dirección en el perfil para la próxima compra
    await supabase.from('profiles').update(shipping).eq('id', user!.id)
    clear()
    await qc.invalidateQueries({ queryKey: ['profile'] })
    await qc.invalidateQueries({ queryKey: ['orders'] })
    await qc.invalidateQueries({ queryKey: ['products'] })
    navigate(`/pedido/${data as number}`, { replace: true, state: { justPlaced: true } })
  })

  const method = watch('payment_method')
  return (
    <div className="container-page pt-8">
      <Seo title="Finalizar compra" />
      <h1 className="mb-6 text-4xl font-bold">Finalizar compra</h1>
      <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-4 text-2xl font-bold">1. Datos de envío</h2>
            <AddressFields register={register} errors={formState.errors} watch={watch} setValue={setValue} />
          </section>
          <section className="card p-6">
            <h2 className="mb-4 text-2xl font-bold">2. Medio de pago</h2>
            <div className="grid gap-3">
              {METHODS.map(({ value, label, hint, icon: Icon }) => (
                <label key={value} className={clsx('flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition', method === value ? 'border-neon-400 bg-brand-600/20' : 'border-white/10 hover:border-white/30')}>
                  <input type="radio" value={value} {...register('payment_method')} className="accent-neon-400" />
                  <Icon className="size-5 text-neon-300" />
                  <span>
                    <span className="block font-semibold">{label}</span>
                    <span className="text-sm text-mist">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-mist">
              Es una tienda de demostración: no se cobra nada. La orden queda registrada como “pendiente”.
            </p>
            <label className="label mt-4" htmlFor="notes">Notas para la entrega (opcional)</label>
            <textarea id="notes" rows={2} className="input" {...register('notes')} />
          </section>
        </div>
        <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-32">
          <h2 className="text-2xl font-bold">Tu pedido</h2>
          <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {rows.map((r) => (
              <li key={r.product.id} className="flex items-center gap-3">
                <img src={imageUrl(r.product.image)} alt="" className="size-12 rounded-lg bg-white object-contain p-1" />
                <span className="line-clamp-2 flex-1 text-sm">{r.quantity} × {r.product.name}</span>
                <span className="text-sm font-semibold">{formatARS(r.subtotal)}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-end justify-between border-t border-white/10 pt-4">
            <span className="text-mist">Total</span>
            <span className="font-display text-3xl font-bold">{formatARS(total)}</span>
          </div>
          <button className="btn-primary w-full py-3" disabled={formState.isSubmitting}>
            {formState.isSubmitting ? <Spinner /> : <Lock className="size-4" />} Confirmar pedido
          </button>
        </aside>
      </form>
    </div>
  )
}
