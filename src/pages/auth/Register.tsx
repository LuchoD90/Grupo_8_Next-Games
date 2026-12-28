import { zodResolver } from '@hookform/resolvers/zod'
import { MailCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import type { z } from 'zod'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { registerSchema } from '@/lib/schemas'
import { authErrorMessage } from '@/lib/authErrors'
import { AuthCard, Divider, SocialButtons } from './SocialButtons'

export default function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sentTo, setSentTo] = useState<string | null>(null)
  const { register, handleSubmit, formState } = useForm<z.input<typeof registerSchema>>({ resolver: zodResolver(registerSchema) })
  const e = formState.errors

  const onSubmit = handleSubmit(async (v) => {
    try {
      const { needsConfirmation } = await signUp(v.email, v.password, v.full_name)
      if (needsConfirmation) setSentTo(v.email)
      else {
        toast.success('¡Cuenta creada!')
        navigate((location.state as { from?: string } | null)?.from ?? '/', { replace: true })
      }
    } catch (err) {
      toast.error(authErrorMessage(err))
    }
  })

  if (sentTo)
    return (
      <AuthCard title="Revisá tu email">
        <div className="space-y-3 text-center text-mist">
          <MailCheck className="mx-auto size-12 text-neon-300" />
          <p>Te mandamos un link a <strong className="text-white">{sentTo}</strong> para confirmar la cuenta.</p>
          <Link to="/ingresar" className="btn-primary">Ir a ingresar</Link>
        </div>
      </AuthCard>
    )

  return (
    <AuthCard title="Creá tu cuenta" subtitle="Es gratis y te lleva menos de un minuto">
      <Seo title="Registrarse" />
      <SocialButtons />
      <Divider>o con tu email</Divider>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="full_name" className="label">Nombre y apellido</label>
          <input id="full_name" autoComplete="name" className="input" {...register('full_name')} />
          {e.full_name && <p className="field-error">{e.full_name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" autoComplete="email" className="input" {...register('email')} />
          {e.email && <p className="field-error">{e.email.message}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="label">Contraseña</label>
            <input id="password" type="password" autoComplete="new-password" className="input" {...register('password')} />
            {e.password && <p className="field-error">{e.password.message}</p>}
          </div>
          <div>
            <label htmlFor="confirm" className="label">Repetila</label>
            <input id="confirm" type="password" autoComplete="new-password" className="input" {...register('confirm')} />
            {e.confirm && <p className="field-error">{e.confirm.message}</p>}
          </div>
        </div>
        <label className="flex items-start gap-2 text-sm text-mist">
          <input type="checkbox" className="mt-1 accent-neon-400" {...register('terms')} />
          <span>Acepto los <Link to="/terminos" className="text-neon-300 underline">términos y condiciones</Link> y la <Link to="/privacidad" className="text-neon-300 underline">política de privacidad</Link>.</span>
        </label>
        {e.terms && <p className="field-error">{e.terms.message}</p>}
        <button className="btn-primary w-full py-3" disabled={formState.isSubmitting}>
          {formState.isSubmitting && <Spinner />} Crear cuenta
        </button>
      </form>
      <p className="text-center text-sm text-mist">
        ¿Ya tenés cuenta? <Link to="/ingresar" state={location.state} className="font-semibold text-neon-300 hover:text-neon-400">Ingresá</Link>
      </p>
    </AuthCard>
  )
}
