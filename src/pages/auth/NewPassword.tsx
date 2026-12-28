import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { passwordRule } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'
import { authErrorMessage } from '@/lib/authErrors'
import { AuthCard } from './SocialButtons'

const schema = z
  .object({ password: passwordRule, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: 'Las contraseñas no coinciden', path: ['confirm'] })

export default function NewPassword() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })
  const onSubmit = handleSubmit(async ({ password }) => {
    const { error } = await supabase.auth.updateUser({ password })
    if (error) return void toast.error(authErrorMessage(error))
    toast.success('Contraseña actualizada')
    navigate('/cuenta', { replace: true })
  })
  return (
    <AuthCard title="Nueva contraseña">
      <Seo title="Nueva contraseña" />
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="password" className="label">Contraseña nueva</label>
          <input id="password" type="password" autoComplete="new-password" className="input" {...register('password')} />
          {formState.errors.password && <p className="field-error">{formState.errors.password.message}</p>}
        </div>
        <div>
          <label htmlFor="confirm" className="label">Repetila</label>
          <input id="confirm" type="password" autoComplete="new-password" className="input" {...register('confirm')} />
          {formState.errors.confirm && <p className="field-error">{formState.errors.confirm.message}</p>}
        </div>
        <button className="btn-primary w-full" disabled={formState.isSubmitting}>{formState.isSubmitting && <Spinner />} Guardar</button>
      </form>
    </AuthCard>
  )
}
