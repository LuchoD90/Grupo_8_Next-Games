import type { Provider, Session, User } from '@supabase/supabase-js'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import type { Profile } from '@/lib/types'

interface AuthValue {
  session: Session | null
  user: User | null
  profile: Profile | null
  isAdmin: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<{ needsConfirmation: boolean }>
  signInWithProvider: (provider: Extract<Provider, 'google' | 'facebook'>) => Promise<void>
  resetPassword: (email: string) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)
  const qc = useQueryClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      setReady(true)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id
  const profileQuery = useQuery({
    queryKey: ['profile', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', userId!).maybeSingle()
      if (error) throw error
      return data as Profile | null
    },
  })

  const value = useMemo<AuthValue>(() => {
    const redirect = `${window.location.origin}/auth/callback`
    return {
      session,
      user: session?.user ?? null,
      profile: profileQuery.data ?? null,
      isAdmin: profileQuery.data?.role === 'admin',
      loading: !ready || (Boolean(userId) && profileQuery.isLoading),
      async signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      },
      async signUp(email, password, fullName) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName }, emailRedirectTo: redirect },
        })
        if (error) throw error
        return { needsConfirmation: !data.session }
      },
      async signInWithProvider(provider) {
        const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: redirect } })
        if (error) throw error
      },
      async resetPassword(email) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/cuenta/nueva-clave`,
        })
        if (error) throw error
      },
      async signOut() {
        await supabase.auth.signOut()
        qc.removeQueries({ queryKey: ['profile'] })
        qc.removeQueries({ queryKey: ['orders'] })
      },
      async refreshProfile() {
        await qc.invalidateQueries({ queryKey: ['profile', userId] })
      },
    }
  }, [session, ready, userId, profileQuery.data, profileQuery.isLoading, qc])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
