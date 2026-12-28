import { AlertTriangle, Home, RotateCw } from 'lucide-react'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

/** Pantalla propia para errores de render o de carga de una ruta. */
export default function RouteError({ standalone = false }: { standalone?: boolean }) {
  const error = useRouteError()
  const chunkFailed = error instanceof Error && /dynamically imported module|Importing a module script failed|Failed to fetch/i.test(error.message)

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <Message standalone={standalone} title="No encontramos esta página" text="Puede que el link esté mal o que la página ya no exista." />
  }
  if (import.meta.env.DEV) console.error(error)
  return (
    <Message
      standalone={standalone}
      title={chunkFailed ? 'Hay una versión nueva del sitio' : 'Algo salió mal'}
      text={chunkFailed ? 'Recargá la página para seguir navegando.' : 'Tuvimos un problema al mostrar esta página. Probá de nuevo en un momento.'}
    />
  )
}

function Message({ title, text, standalone }: { title: string; text: string; standalone: boolean }) {
  return (
    <div className={standalone ? 'grid min-h-dvh place-items-center px-4' : 'container-page py-20'}>
      <div className="card mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-12 text-center">
        <AlertTriangle className="size-10 text-amber-300" />
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <p className="text-mist">{text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
            <RotateCw className="size-4" /> Recargar
          </button>
          {/* Un <a> y no <Link>: si el error vino del router, conviene una carga limpia. */}
          <a href="/" className="btn-ghost">
            <Home className="size-4" /> Ir al inicio
          </a>
        </div>
      </div>
    </div>
  )
}
