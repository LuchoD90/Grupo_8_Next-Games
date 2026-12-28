/** Traduce los errores de Supabase Auth a mensajes claros en castellano. */
export function authErrorMessage(e: unknown): string {
  const msg = e instanceof Error ? e.message : ''
  if (/invalid login credentials/i.test(msg)) return 'Email o contraseña incorrectos'
  if (/email not confirmed/i.test(msg)) return 'Confirmá tu email antes de ingresar (revisá tu casilla)'
  if (/already registered/i.test(msg)) return 'Ese email ya tiene una cuenta'
  if (/rate limit|too many/i.test(msg)) return 'Demasiados intentos, esperá un momento'
  return msg || 'Ocurrió un error, probá de nuevo'
}
