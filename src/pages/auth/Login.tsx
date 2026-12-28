import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import type { z } from 'zod'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { authErrorMessage } from '@/lib/authErrors'
import { loginSchema } from '@/lib/schemas'
import { AuthCard, Divider, SocialButtons } from './SocialButtons'


export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'
  const [show, setShow] = useState(false)
  const { register, handleSubmit, formState } = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) })

  const onSubmit = handleSubmit(async ({ email, password }) => {
    try {
      await signIn(email, password)
      toast.success('¡Hola de nuevo!')
      navigate(from, { replace: true })
    } catch (e) {
      toast.error(authErrorMessage(e))
    }
  })

  return (
    <AuthCard title="Ingresá a tu cuenta" subtitle="Para comprar, guardar favoritos y seguir tus pedidos">
      <Seo title="Ingresar" />
      <SocialButtons />
      <Divider>o con tu email</Divider>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" autoComplete="email" className="input" {...register('email')} />
          {formState.errors.email && <p className="field-error">{formState.errors.email.message}</p>}
        </div>
        <div>
          <div className="flex justify-between">
            <label htmlFor="password" className="label">Contraseña</label>
            <Link to="/recuperar" className="text-xs text-neon-300 hover:text-neon-400">¿La olvidaste?</Link>
          </div>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" className="input pr-10" {...register('password')} />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-mist" aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {formState.errors.password && <p className="field-error">{formState.errors.password.message}</p>}
        </div>
        <button className="btn-primary w-full py-3" disabled={formState.isSubmitting}>
          {formState.isSubmitting && <Spinner />} Ingresar
        </button>
      </form>
      <p className="text-center text-sm text-mist">
        ¿No tenés cuenta? <Link to="/registro" state={location.state} className="font-semibold text-neon-300 hover:text-neon-400">Registrate</Link>
      </p>
    </AuthCard>
  )
}
