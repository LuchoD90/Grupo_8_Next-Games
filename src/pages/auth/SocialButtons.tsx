import { useState } from 'react'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
      <path fill="#fff" d="m16.7 15.5.5-3.5h-3.4V9.8c0-1 .5-1.9 2-1.9h1.5v-3s-1.4-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7V12h-3v3.5h3v8.4a12.1 12.1 0 0 0 3.8 0v-8.4z" />
    </svg>
  )
}

export function SocialButtons() {
  const { signInWithProvider } = useAuth()
  const [busy, setBusy] = useState<string | null>(null)
  const go = async (provider: 'google' | 'facebook') => {
    setBusy(provider)
    try {
      await signInWithProvider(provider)
    } catch (e) {
      const msg = e instanceof Error ? e.message : ''
      toast.error(
        /not enabled|unsupported provider/i.test(msg)
          ? `El ingreso con ${provider === 'google' ? 'Google' : 'Facebook'} todavía no está habilitado`
          : 'No pudimos conectar, probá de nuevo',
      )
      setBusy(null)
    }
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button type="button" onClick={() => go('google')} disabled={!!busy} className="btn-ghost py-3">
        {busy === 'google' ? <Spinner /> : <GoogleLogo />} Google
      </button>
      <button type="button" onClick={() => go('facebook')} disabled={!!busy} className="btn-ghost py-3">
        {busy === 'facebook' ? <Spinner /> : <FacebookLogo />} Facebook
      </button>
    </div>
  )
}

export function Divider({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-mist/70">
      <span className="h-px flex-1 bg-white/10" /> {children} <span className="h-px flex-1 bg-white/10" />
    </div>
  )
}

export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="container-page flex justify-center py-12">
      <div className="card w-full max-w-md space-y-6 p-8 animate-fade-in">
        <div className="space-y-1 text-center">
          <img src="/images/brand/next-games-nuevologo.webp" alt="" className="mx-auto size-16" />
          <h1 className="text-3xl font-bold">{title}</h1>
          {subtitle && <p className="text-sm text-mist">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
