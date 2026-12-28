# Next Games 2.0

E-commerce gamer de videojuegos, consolas, notebooks, periféricos y gift cards. Es la versión renovada del proyecto integrador del **Grupo 8** (Luis Dick y Agustina Acosta), reescrita de Express + EJS + MySQL a una SPA moderna.

> La versión original (la que estaba publicada en Render) quedó intacta en la rama [`legacy/express-render`](../../tree/legacy/express-render) y en el tag `v1-render`.

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | React 19, TypeScript (strict), Vite, React Router, TanStack Query, Tailwind CSS 4 |
| Formularios | React Hook Form + Zod |
| Base de datos y auth | Supabase (Postgres con Row Level Security, Auth con email, Google y Facebook, Storage) |
| APIs propias | Funciones serverless de Vercel en TypeScript (`/api`), con caché en el CDN |
| Calidad | Vitest + Testing Library, oxlint, GitHub Actions |

## Funcionalidades

- **Catálogo** con búsqueda, categorías, filtros por estado y precio, orden y paginación.
- **Detalle de producto** con galería, stock, precio con descuento y equivalente en USD.
- **Carrito** que funciona sin cuenta (localStorage) y se une al de tu cuenta al ingresar.
- **Checkout** con dirección autocompletada (provincias y localidades de la API Georef) y orden creada del lado del servidor (`place_order`): los precios se calculan en la base, no en el navegador.
- **Cuentas**: registro con email, ingreso con **Google** y **Facebook**, recuperación de contraseña, perfil con foto, historial de pedidos y favoritos.
- **Panel de administración**: métricas, ABM de productos con subida de imágenes, estados de pedidos, roles de usuarios y consultas recibidas.
- **Contacto y newsletter** guardados en la base.
- **Descubrí**: ofertas de juegos de PC en vivo y juegos free to play.

## APIs externas que consume

| API | Uso | Ruta propia |
| --- | --- | --- |
| [DolarAPI](https://dolarapi.com) | Cotización del dólar para mostrar precios en USD | `GET /api/dolar` |
| [CheapShark](https://apidocs.cheapshark.com) | Ofertas de juegos de PC en distintas tiendas | `GET /api/deals` |
| [FreeToGame](https://www.freetogame.com/api-doc) | Juegos free to play populares | `GET /api/free-games` |
| [Georef](https://datosgobar.github.io/georef-ar-api/) | Provincias y localidades de Argentina | `GET /api/georef` |

Las llamadas pasan por las funciones de `/api`, que limpian la respuesta, manejan errores y la cachean en el edge.

## Correr en local

```bash
npm install
cp .env.example .env.local   # completá VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Para probar también las funciones de `/api` en local usá `npx vercel dev`.

Scripts: `npm run build`, `npm test`, `npm run lint`, `npm run typecheck`.

## Base de datos

En `supabase/migrations` están el esquema con sus políticas de seguridad, los buckets de imágenes y la carga de los 50 productos originales. `supabase/setup.sql` junta todo en un solo archivo para pegar en el SQL Editor de un proyecto vacío.

Para que una cuenta sea administradora, agregá su email antes de que se registre:

```sql
insert into public.admin_emails (email) values ('tu@email.com');
-- o, si ya está registrada:
update public.profiles set role = 'admin' where email = 'tu@email.com';
```

## Login con Google y Facebook

1. **Supabase → Authentication → URL Configuration**: poné la URL del sitio como *Site URL* y agregá `https://TU-SITIO/auth/callback` en *Redirect URLs*.
2. **Google**: en Google Cloud Console creá un cliente OAuth (tipo *Aplicación web*) con el redirect `https://TU-PROYECTO.supabase.co/auth/v1/callback`. Pegá el Client ID y el secreto en *Supabase → Authentication → Providers → Google*.
3. **Facebook**: en Meta for Developers creá una app con *Inicio de sesión con Facebook*, usá el mismo redirect de Supabase y pegá el App ID y el secreto en *Providers → Facebook*.

Los secretos quedan guardados en Supabase, nunca en este repositorio.

## Deploy

El proyecto está preparado para Vercel (`vercel.json`). Hay que cargar las dos variables `VITE_SUPABASE_*` en el proyecto de Vercel.
