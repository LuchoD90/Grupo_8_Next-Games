import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { authErrorMessage } from '@/lib/authErrors'
import { AuthCard } from './SocialButtons'

const schema = z.object({ email: z.email('Ingresá un email válido') })

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { register, handleSubmit, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })
  const onSubmit = handleSubmit(async ({ email }) => {
    try {
      await resetPassword(email)
      setDone(true)
    } catch (e) {
      setError(authErrorMessage(e))
    }
  })
  return (
    <AuthCard title="Recuperar contraseña" subtitle="Te mandamos un link para crear una nueva">
      <Seo title="Recuperar contraseña" />
      {done ? (
        <p className="text-center text-mist">Si el email tiene una cuenta, vas a recibir el link en unos minutos.</p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="email" className="label">Email</label>
            <input id="email" type="email" className="input" {...register('email')} />
            {formState.errors.email && <p className="field-error">{formState.errors.email.message}</p>}
            {error && <p className="field-error">{error}</p>}
          </div>
          <button className="btn-primary w-full" disabled={formState.isSubmitting}>{formState.isSubmitting && <Spinner />} Enviar link</button>
        </form>
      )}
      <Link to="/ingresar" className="block text-center text-sm text-neon-300">Volver a ingresar</Link>
    </AuthCard>
  )
}
