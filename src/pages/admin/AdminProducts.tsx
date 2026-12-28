import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageLoader } from '@/components/ui/Spinner'
import { finalPrice, formatARS, imageUrl } from '@/lib/format'
import { deleteProduct, fetchAdminProducts, setProductVisible } from '@/services/admin'

export default function AdminProducts() {
  const [search, setSearch] = useState('')
  const qc = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: ['admin', 'products', search], queryFn: () => fetchAdminProducts(search) })
  const invalidate = () => Promise.all([qc.invalidateQueries({ queryKey: ['admin'] }), qc.invalidateQueries({ queryKey: ['products'] })])

  const visibility = useMutation({
    mutationFn: ({ id, visible }: { id: number; visible: boolean }) => setProductVisible(id, visible),
    onSuccess: invalidate,
    onError: () => toast.error('No se pudo actualizar'),
  })
  const remove = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      toast.success('Producto eliminado')
      return invalidate()
    },
    onError: () => toast.error('No se pudo eliminar (puede tener pedidos asociados)'),
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist/60" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nombre" className="input pl-9" aria-label="Buscar productos" />
        </div>
        <Link to="/admin/productos/nuevo" className="btn-primary"><Plus className="size-4" /> Nuevo producto</Link>
      </div>
      {isLoading ? (
        <PageLoader />
      ) : error ? (
        <ErrorState error={error} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-mist">
              <tr>
                <th className="p-3">Producto</th>
                <th className="p-3">Categoría</th>
                <th className="p-3">Precio final</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Estado</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={imageUrl(p.image)} alt="" className="size-10 rounded-lg bg-white object-contain p-0.5" />
                      <span className={p.visible ? '' : 'text-mist line-through'}>{p.name}</span>
                    </div>
                  </td>
                  <td className="p-3 text-mist">{p.category?.name}</td>
                  <td className="p-3">{formatARS(finalPrice(p.price, p.discount))}{p.discount > 0 && <span className="ml-1 text-xs text-emerald-300">-{p.discount}%</span>}</td>
                  <td className={`p-3 ${p.stock === 0 ? 'text-red-300' : ''}`}>{p.stock}</td>
                  <td className="p-3">{p.state?.label}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button className="btn-ghost px-2.5 py-1.5" onClick={() => visibility.mutate({ id: p.id, visible: !p.visible })} aria-label={p.visible ? 'Ocultar' : 'Mostrar'} title={p.visible ? 'Ocultar de la tienda' : 'Mostrar en la tienda'}>
                        {p.visible ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                      </button>
                      <Link to={`/admin/productos/${p.id}`} className="btn-ghost px-2.5 py-1.5" aria-label="Editar"><Pencil className="size-4" /></Link>
                      <button
                        className="btn-ghost px-2.5 py-1.5 text-red-300"
                        aria-label="Eliminar"
                        onClick={() => {
                          if (window.confirm(`¿Eliminar "${p.name}"? No se puede deshacer.`)) remove.mutate(p.id)
                        }}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
