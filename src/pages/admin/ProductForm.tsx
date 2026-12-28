import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ImagePlus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { PageLoader, Spinner } from '@/components/ui/Spinner'
import { useCategories } from '@/hooks/useCategories'
import { finalPrice, formatARS, imageUrl } from '@/lib/format'
import { productSchema, type ProductValues } from '@/lib/schemas'
import { fetchAdminProduct, saveProduct, uploadProductImage } from '@/services/admin'

export default function ProductForm() {
  const { id } = useParams()
  const isNew = !id || id === 'nuevo'
  const productId = isNew ? null : Number(id)
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { data: categories } = useCategories()
  const [image, setImage] = useState<string | null>(null)
  const [gallery, setGallery] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)

  const existing = useQuery({ queryKey: ['admin', 'product', productId], queryFn: () => fetchAdminProduct(productId!), enabled: !isNew })
  const { register, handleSubmit, reset, watch, formState } = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: '', description: '', price: 0, discount: 0, stock: 10, category_id: 1, state_id: 1, visible: true },
  })

  useEffect(() => {
    const p = existing.data
    if (!p) return
    reset({ name: p.name, description: p.description, price: p.price, discount: p.discount, stock: p.stock, category_id: p.category_id, state_id: p.state_id, visible: p.visible })
    setImage(p.image)
    setGallery([...(p.images ?? [])].sort((a, b) => a.position - b.position).map((i) => i.url))
  }, [existing.data, reset])

  const upload = async (files: FileList | null, main: boolean) => {
    if (!files?.length) return
    setUploading(true)
    try {
      const urls = await Promise.all([...files].map((f) => {
        if (f.size > 3 * 1024 * 1024) throw new Error(`${f.name} pesa más de 3 MB`)
        return uploadProductImage(f)
      }))
      if (main) setImage(urls[0]!)
      else setGallery((g) => [...g, ...urls])
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'No se pudo subir la imagen')
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      await saveProduct(productId, values, image, gallery)
      await Promise.all([qc.invalidateQueries({ queryKey: ['admin'] }), qc.invalidateQueries({ queryKey: ['products'] }), qc.invalidateQueries({ queryKey: ['product'] })])
      toast.success(isNew ? 'Producto creado' : 'Cambios guardados')
      navigate('/admin/productos')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'No se pudo guardar')
    }
  })

  if (!isNew && existing.isLoading) return <PageLoader />
  const e = formState.errors
  const price = Number(watch('price')) || 0
  const discount = Number(watch('discount')) || 0

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6">
      <h2 className="text-2xl font-bold">{isNew ? 'Nuevo producto' : `Editar #${productId}`}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="name">Nombre</label>
          <input id="name" className="input" {...register('name')} />
          {e.name && <p className="field-error">{e.name.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="description">Descripción</label>
          <textarea id="description" rows={5} className="input" {...register('description')} />
        </div>
        <div>
          <label className="label" htmlFor="price">Precio de lista (ARS)</label>
          <input id="price" type="number" min={0} className="input" {...register('price')} />
          {e.price && <p className="field-error">{e.price.message}</p>}
        </div>
        <div>
          <label className="label" htmlFor="discount">Descuento (%)</label>
          <input id="discount" type="number" min={0} max={90} className="input" {...register('discount')} />
          {e.discount && <p className="field-error">{e.discount.message}</p>}
          <p className="mt-1 text-xs text-mist">Precio final: {formatARS(finalPrice(price, discount))}</p>
        </div>
        <div>
          <label className="label" htmlFor="stock">Stock</label>
          <input id="stock" type="number" min={0} className="input" {...register('stock')} />
        </div>
        <div>
          <label className="label" htmlFor="category_id">Categoría</label>
          <select id="category_id" className="input" {...register('category_id')}>
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="state_id">Etiqueta</label>
          <select id="state_id" className="input" {...register('state_id')}>
            <option value={1}>Normal</option>
            <option value={2}>Nuevo</option>
            <option value={3}>En oferta</option>
          </select>
        </div>
        <label className="flex items-center gap-2 self-end text-sm">
          <input type="checkbox" className="accent-neon-400" {...register('visible')} /> Visible en la tienda
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
        <div>
          <p className="label">Imagen principal</p>
          <label className="relative grid aspect-square cursor-pointer place-items-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-white">
            {image ? <img src={imageUrl(image)} alt="" className="size-full object-contain p-2" /> : <ImagePlus className="size-8 text-ink-700" />}
            <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(ev) => upload(ev.target.files, true)} />
          </label>
        </div>
        <div>
          <p className="label">Galería</p>
          <div className="flex flex-wrap gap-2">
            {gallery.map((g) => (
              <div key={g} className="relative size-24 overflow-hidden rounded-xl bg-white">
                <img src={imageUrl(g)} alt="" className="size-full object-contain p-1" />
                <button type="button" onClick={() => setGallery((gs) => gs.filter((x) => x !== g))} className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-ink-950/80" aria-label="Quitar imagen">
                  <X className="size-3" />
                </button>
              </div>
            ))}
            <label className="grid size-24 cursor-pointer place-items-center rounded-xl border border-dashed border-white/20 hover:bg-white/5">
              {uploading ? <Spinner /> : <ImagePlus className="size-6 text-mist" />}
              <input type="file" multiple accept="image/jpeg,image/png,image/webp" hidden onChange={(ev) => upload(ev.target.files, false)} />
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Link to="/admin/productos" className="btn-ghost">Cancelar</Link>
        <button className="btn-primary" disabled={formState.isSubmitting || uploading}>{formState.isSubmitting && <Spinner />} Guardar</button>
      </div>
    </form>
  )
}
