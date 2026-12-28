import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form'
import type { AddressValues } from '@/lib/schemas'
import { getCities, getProvinces } from '@/services/external'

/**
 * Campos de dirección. Provincias y localidades vienen de la API pública Georef
 * del Gobierno argentino (apis.datos.gob.ar), igual que en la versión original.
 */
export function AddressFields<T extends AddressValues>({
  register,
  errors,
  watch,
  setValue,
}: {
  register: UseFormRegister<T>
  errors: FieldErrors<T>
  watch: UseFormWatch<T>
  setValue: UseFormSetValue<T>
}) {
  const reg = register as unknown as UseFormRegister<AddressValues>
  const err = errors as FieldErrors<AddressValues>
  const province = (watch as unknown as UseFormWatch<AddressValues>)('province')
  const provinces = useQuery({ queryKey: ['georef', 'provincias'], queryFn: getProvinces, staleTime: Infinity })
  const cities = useQuery({
    queryKey: ['georef', 'localidades', province],
    queryFn: () => getCities(province),
    enabled: Boolean(province),
    staleTime: Infinity,
  })
  const georefDown = provinces.isError
  const sv = setValue as unknown as UseFormSetValue<AddressValues>
  const w = watch as unknown as UseFormWatch<AddressValues>
  const city = w('city')

  // Al llegar las opciones, re-aplicar el valor guardado para que el <select> lo muestre
  useEffect(() => {
    if (provinces.data && province) sv('province', province)
    if (cities.data && city) sv('city', city)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provinces.data, cities.data])

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label" htmlFor="full_name">Nombre y apellido</label>
        <input id="full_name" className="input" autoComplete="name" {...reg('full_name')} />
        {err.full_name && <p className="field-error">{err.full_name.message}</p>}
      </div>
      <div>
        <label className="label" htmlFor="phone">Teléfono</label>
        <input id="phone" className="input" autoComplete="tel" inputMode="tel" placeholder="11 2345 6789" {...reg('phone')} />
        {err.phone && <p className="field-error">{err.phone.message}</p>}
      </div>
      <div>
        <label className="label" htmlFor="province">Provincia</label>
        {georefDown ? (
          <input id="province" className="input" {...reg('province')} />
        ) : (
          <select
            id="province"
            className="input"
            {...reg('province', {
              onChange: () => (setValue as unknown as UseFormSetValue<AddressValues>)('city', ''),
            })}
          >
            <option value="">{provinces.isLoading ? 'Cargando…' : 'Elegí tu provincia'}</option>
            {provinces.data?.map((p) => (
              <option key={p.id} value={p.nombre}>{p.nombre}</option>
            ))}
          </select>
        )}
        {err.province && <p className="field-error">{err.province.message}</p>}
      </div>
      <div>
        <label className="label" htmlFor="city">Localidad</label>
        {georefDown || cities.isError ? (
          <input id="city" className="input" {...reg('city')} />
        ) : (
          <select id="city" className="input" disabled={!province} {...reg('city')}>
            <option value="">{!province ? 'Primero elegí la provincia' : cities.isLoading ? 'Cargando…' : 'Elegí tu localidad'}</option>
            {cities.data?.map((c) => (
              <option key={c.id} value={c.nombre}>{c.nombre}</option>
            ))}
          </select>
        )}
        {err.city && <p className="field-error">{err.city.message}</p>}
      </div>
      <div>
        <label className="label" htmlFor="zip">Código postal</label>
        <input id="zip" className="input" autoComplete="postal-code" {...reg('zip')} />
        {err.zip && <p className="field-error">{err.zip.message}</p>}
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="address">Calle, número, piso y depto.</label>
        <input id="address" className="input" autoComplete="street-address" {...reg('address')} />
        {err.address && <p className="field-error">{err.address.message}</p>}
      </div>
    </div>
  )
}
