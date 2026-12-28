import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/ui/Seo'

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="container-page pt-10">
      <Seo title={title} />
      <h1 className="mb-6 text-4xl font-bold">{title}</h1>
      <div className="prose-ng">{children}</div>
    </div>
  )
}

export function About() {
  return (
    <Page title="Sobre Next Games">
      <p>
        Somos una tienda en línea especializada en videojuegos, consolas, periféricos, notebooks y gift cards. Nos apasiona brindar la mejor experiencia
        en el mundo gamer, tanto a jugadores casuales como profesionales.
      </p>
      <p>
        Trabajamos con los principales fabricantes y desarrolladores de la industria para ofrecer productos de calidad, y contamos con un equipo que da
        asesoramiento y soporte personalizado para que cada compra sea segura y simple.
      </p>
      <h2>El proyecto</h2>
      <p>
        Next Games nació como el proyecto integrador del Grupo 8 (Luis Dick y Agustina Acosta). Esta es la versión 2: reescrita en React y TypeScript, con
        Supabase como base de datos y autenticación, y desplegada en Vercel.
      </p>
      <p><Link to="/productos" className="btn-primary not-prose">Ver el catálogo</Link></p>
    </Page>
  )
}

const FAQ: { group: string; items: [string, string][] }[] = [
  {
    group: 'General',
    items: [
      ['¿Cómo hago un pedido?', 'Elegí los productos, sumalos al carrito, ingresá con tu cuenta (email, Google o Facebook) y completá los datos de envío y el medio de pago.'],
      ['¿Qué medios de pago aceptan?', 'Tarjeta de crédito o débito, Mercado Pago y transferencia bancaria.'],
      ['¿Puedo cancelar o modificar mi pedido?', 'Una vez confirmado no se puede modificar, pero si querés cancelarlo escribinos lo antes posible desde Contacto y te ayudamos.'],
      ['¿Hay descuentos?', 'Sí. Los productos marcados como “Oferta” ya tienen el descuento aplicado en el precio.'],
    ],
  },
  {
    group: 'Envíos',
    items: [
      ['¿Cuánto tarda en llegar?', 'Por lo general entre 3 y 7 días hábiles según tu ubicación. En fechas de mucha demanda puede demorar un poco más.'],
      ['¿Cuánto cuesta el envío?', 'Nada: el envío es gratis a todo el país.'],
      ['¿Hacen envíos internacionales?', 'Por ahora solo enviamos dentro de la República Argentina.'],
      ['¿Cómo sigo mi pedido?', 'En “Mis pedidos” ves el estado de cada compra: pendiente, pagada, enviada o entregada.'],
    ],
  },
  {
    group: 'Devoluciones',
    items: [
      ['¿Cuál es la política de devoluciones?', 'Tenés 30 días desde que recibís el pedido. El producto tiene que estar sin uso y en su empaque original.'],
      ['¿Cuánto tarda el reembolso?', 'Una vez que recibimos y revisamos el producto, el reembolso se hace por el mismo medio de pago.'],
    ],
  },
]

export function Faq() {
  return (
    <Page title="Preguntas frecuentes">
      {FAQ.map((g) => (
        <section key={g.group} className="space-y-2">
          <h2>{g.group}</h2>
          {g.items.map(([q, a]) => (
            <details key={q} className="card group p-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-white">
                {q}
                <ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-2">{a}</p>
            </details>
          ))}
        </section>
      ))}
      <p>¿No encontraste lo que buscabas? <Link to="/contacto" className="text-neon-300 underline">Escribinos</Link>.</p>
    </Page>
  )
}

export function Returns() {
  return (
    <Page title="Política de devoluciones">
      <p>Si por algún motivo necesitás devolver un producto, tenés estas opciones dentro de los 30 días posteriores a la compra:</p>
      <ul>
        <li><strong>Devolución con reembolso:</strong> te devolvemos el total por el mismo medio de pago.</li>
        <li><strong>Cambio de producto:</strong> por otro de igual o mayor valor, sujeto a disponibilidad.</li>
      </ul>
      <h2>Condiciones</h2>
      <ul>
        <li>El producto tiene que estar en su estado original, sin uso y con su empaque.</li>
        <li>Tiene que volver con todos sus accesorios y componentes.</li>
        <li>Necesitamos el comprobante de compra.</li>
        <li>Las gift cards y códigos digitales ya entregados no tienen devolución.</li>
      </ul>
      <h2>Cómo hacerlo</h2>
      <ul>
        <li>Escribinos desde <Link to="/contacto" className="text-neon-300 underline">Contacto</Link> con tu número de pedido.</li>
        <li>Te pasamos un número de autorización y los datos para el envío.</li>
        <li>El costo del envío de vuelta corre por tu cuenta, salvo que el error haya sido nuestro.</li>
      </ul>
    </Page>
  )
}

export function Terms() {
  return (
    <Page title="Términos y condiciones">
      <p>Al usar Next Games aceptás estas condiciones. Es un proyecto de demostración: las compras no generan cobros reales.</p>
      <h2>Cuenta</h2>
      <p>Sos responsable de mantener la confidencialidad de tu cuenta y de la actividad que ocurra en ella.</p>
      <h2>Precios y stock</h2>
      <p>Los precios están expresados en pesos argentinos e incluyen impuestos. El stock y los precios pueden cambiar sin previo aviso. Los valores en dólares son solo de referencia.</p>
      <h2>Contenido de terceros</h2>
      <p>La sección Descubrí muestra datos de servicios externos (CheapShark, FreeToGame, DolarAPI). No vendemos esos productos y los links llevan a las tiendas de origen.</p>
    </Page>
  )
}

export function Privacy() {
  return (
    <Page title="Política de privacidad">
      <p>Usamos tus datos solo para gestionar tu cuenta, tus pedidos y, si te suscribís, el newsletter.</p>
      <h2>Qué guardamos</h2>
      <ul>
        <li>Nombre, email y foto (si ingresás con Google o Facebook, los que esos servicios nos comparten).</li>
        <li>Teléfono y dirección de envío, si los cargás.</li>
        <li>Tus pedidos, favoritos y carrito.</li>
      </ul>
      <h2>Seguridad</h2>
      <p>Las contraseñas nunca se guardan en texto plano y el acceso a los datos está protegido por reglas de seguridad a nivel de fila: cada persona ve solo lo suyo.</p>
      <h2>Tus derechos</h2>
      <p>Podés pedir que corrijamos o borremos tus datos escribiéndonos desde Contacto.</p>
    </Page>
  )
}

export function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
      <Seo title="Página no encontrada" />
      <p className="font-display text-8xl font-bold text-neon-400">404</p>
      <h1 className="text-3xl font-bold">Game over: esta página no existe</h1>
      <p className="text-mist">Puede que el link esté mal o que la hayamos movido.</p>
      <Link to="/" className="btn-primary">Volver al inicio</Link>
    </div>
  )
}
