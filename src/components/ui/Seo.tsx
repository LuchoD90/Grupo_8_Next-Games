import { useEffect } from 'react'

/** Título de la pestaña por página (React 19 también permite <title> en el árbol). */
export function Seo({ title, description }: { title: string; description?: string }) {
  useEffect(() => {
    document.title = `${title} | Next Games`
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
  return null
}
