import { zodResolver } from '@hookform/resolvers/zod'
import { Camera, Heart, KeyRound, Package } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { AddressFields } from '@/components/AddressFields'
import { Seo } from '@/components/ui/Seo'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/context/AuthContext'
import { formatDate, initials } from '@/lib/format'
import { addressSchema, type AddressValues } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'

export default function Profile() {
  const { user, profile, refreshProfile, resetPassword } = useAuth()
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const { register, handleSubmit, formState, watch, setValue, reset } = useForm<AddressValues>({ resolver: zodResolver(addressSchema) })

  useEffect(() => {
    if (profile)
      reset({
        full_name: profile.full_name ?? '',
        phone: profile.phone ?? '',
        province: profile.province ?? '',
        city: profile.city ?? '',
        address: profile.address ?? '',
        zip: profile.zip ?? '',
      })
  }, [profile, reset])

  const onSubmit = handleSubmit(async (values) => {
    const { error } = await supabase.from('profiles').update(values).eq('id', user!.id)
    if (error) return void toast.error('No se pudieron guardar los cambios')
    await refreshProfile()
    toast.success('Datos actualizados')
  })

  const onAvatar = async (file: File) => {
    if (file.size > 1024 * 1024) return void toast.error('La imagen tiene que pesar menos de 1 MB')
    setUploading(true)
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const path = `${user!.id}/avatar-${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: true, contentType: file.type })
    if (error) {
      setUploading(false)
      return void toast.error('No se pudo subir la imagen')
    }
    const { data } = supabase.storage.from('avatars').getPublicUrl(path)
    await supabase.from('profiles').update({ avatar_url: data.publicUrl }).eq('id', user!.id)
    await refreshProfile()
    setUploading(false)
    toast.success('Foto actualizada')
  }

  const provider = user?.app_metadata.provider
  return (
    <div className="container-page max-w-5xl pt-8">
      <Seo title="Mi perfil" />
      <h1 className="mb-6 text-4xl font-bold">Mi perfil</h1>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="card h-fit space-y-4 p-6 text-center">
          <div className="relative mx-auto size-28">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Tu foto" className="size-28 rounded-full object-cover" />
            ) : (
              <span className="grid size-28 place-items-center rounded-full bg-brand-500 text-3xl font-bold">{initials(profile?.full_name ?? user?.email)}</span>
            )}
            <button onClick={() => fileRef.current?.click()} className="absolute bottom-0 right-0 grid size-9 place-items-center rounded-full bg-neon-400 text-ink-950" aria-label="Cambiar foto">
              {uploading ? <Spinner className="size-4" /> : <Camera className="size-4" />}
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => e.target.files?.[0] && onAvatar(e.target.files[0])} />
          </div>
          <div>
            <p className="font-semibold">{profile?.full_name ?? 'Sin nombre'}</p>
            <p className="text-sm text-mist">{user?.email}</p>
            {profile && <p className="mt-1 text-xs text-mist/70">Cliente desde {formatDate(profile.created_at)}</p>}
            {profile?.role === 'admin' && <span className="chip mt-2 bg-neon-400/20 text-neon-300">Administrador</span>}
          </div>
          <div className="grid gap-2 text-left">
            <Link to="/cuenta/pedidos" className="btn-ghost justify-start"><Package className="size-4" /> Mis pedidos</Link>
            <Link to="/favoritos" className="btn-ghost justify-start"><Heart className="size-4" /> Favoritos</Link>
            {(!provider || provider === 'email') && (
              <button
                className="btn-ghost justify-start"
                onClick={async () => {
                  await resetPassword(user!.email!)
                  toast.success('Te mandamos un link para cambiar la contraseña')
                }}
              >
                <KeyRound className="size-4" /> Cambiar contraseña
              </button>
            )}
          </div>
        </aside>
        <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6">
          <h2 className="text-2xl font-bold">Datos personales y de envío</h2>
          <AddressFields register={register} errors={formState.errors} watch={watch} setValue={setValue} />
          <div className="flex justify-end">
            <button className="btn-primary" disabled={formState.isSubmitting || !formState.isDirty}>
              {formState.isSubmitting && <Spinner />} Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
