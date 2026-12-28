import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageLoader } from '@/components/ui/Spinner'
import { supabase } from '@/lib/supabase'
import { AuthCard } from './SocialButtons'

/** Destino del login con Google/Facebook y de los links de confirmación por email. */
export default function AuthCallback() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const hash = new URLSearchParams(window.location.hash.slice(1))
    const err = params.get('error_description') ?? hash.get('error_description')
    if (err) {
      setError(err)
      return
    }
    const code = params.get('code')
    const finish = () => navigate('/', { replace: true })
    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
        if (error && !/already|used/i.test(error.message)) setError(error.message)
        else finish()
      })
    } else {
      supabase.auth.getSession().then(({ data }) => (data.session ? finish() : setError('El link venció o ya se usó.')))
    }
  }, [navigate])

  if (!error) return <PageLoader />
  return (
    <AuthCard title="No pudimos completar el ingreso">
      <p className="text-center text-mist">{error}</p>
      <Link to="/ingresar" className="btn-primary w-full">Volver a intentar</Link>
    </AuthCard>
  )
}
