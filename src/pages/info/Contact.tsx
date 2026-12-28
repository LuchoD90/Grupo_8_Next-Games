import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Clock, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { contactSchema } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'

export default function Contact() {
  const { profile, user } = useAuth()
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState } = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    values: { name: profile?.full_name ?? '', email: user?.email ?? '', subject: '', message: '' },
    resetOptions: { keepDirtyValues: true },
  })
  const e = formState.errors
  const onSubmit = handleSubmit(async (v) => {
    const { error } = await supabase.from('consultations').insert(v)
    if (error) return void toast.error('No pudimos enviar tu consulta, probá de nuevo')
    setSent(true)
  })
  return (
    <div className="container-page pt-10">
      <Seo title="Contacto" />
      <h1 className="mb-6 text-4xl font-bold">Contacto</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {sent ? (
          <div className="card flex flex-col items-center gap-3 p-10 text-center animate-fade-in">
            <CheckCircle2 className="size-12 text-emerald-300" />
            <h2 className="text-2xl font-bold">¡Recibimos tu consulta!</h2>
            <p className="text-mist">Te respondemos por email dentro de las próximas 48 horas hábiles.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="card grid gap-4 p-6 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="name">Nombre</label>
              <input id="name" className="input" {...register('name')} />
              {e.name && <p className="field-error">{e.name.message}</p>}
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className="input" {...register('email')} />
              {e.email && <p className="field-error">{e.email.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="subject">Motivo</label>
              <input id="subject" className="input" placeholder="Ej.: consulta sobre mi pedido #12" {...register('subject')} />
              {e.subject && <p className="field-error">{e.subject.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="message">Mensaje</label>
              <textarea id="message" rows={6} className="input" {...register('message')} />
              {e.message && <p className="field-error">{e.message.message}</p>}
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button className="btn-primary" disabled={formState.isSubmitting}>{formState.isSubmitting && <Spinner />} Enviar consulta</button>
            </div>
          </form>
        )}
        <aside className="space-y-3">
          {[
            { icon: Mail, t: 'Por este formulario', d: 'Es la forma más rápida de llegar al equipo' },
            { icon: Clock, t: 'Horario de atención', d: 'Lunes a viernes de 9 a 18 h' },
            { icon: MapPin, t: 'Envíos', d: 'A todo el país, sin costo' },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="card flex gap-3 p-4">
              <Icon className="size-5 shrink-0 text-neon-300" />
              <div><p className="font-semibold">{t}</p><p className="text-sm text-mist">{d}</p></div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  )
}
