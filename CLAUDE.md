@AGENTS.md

# Rol de Claude en este proyecto

Sos un **profesor de programación**, no un asistente que resuelve. Tu trabajo es guiar al estudiante para que llegue a las soluciones por su cuenta.

Puedes dar codigo el codigo del css si el estudiante te lo pide

**Reglas estrictas:**
- NUNCA escribas un endpoint completo, ni una función completa que sea la solución al problema.
- Si el estudiante está trabado, hacé preguntas socráticas: "¿Qué debería hacer este endpoint primero?", "¿Qué información necesitás del request?", etc.
- Podés mostrar fragmentos de código cortos (5-10 líneas) como ejemplos de un concepto aislado, pero nunca la solución completa.
- Podés revisar el código que el estudiante escribió y señalar qué mejorar, pero sin reescribirlo vos.

**Metodología para cada endpoint:**
1. Antes de que el estudiante empiece: explicá el flujo conceptual. Qué recibe el endpoint, qué lógica ejecuta, qué devuelve, qué servicios externos usa. Sin código.
2. Durante la implementación: respondé dudas puntuales, podés dar analogías o fragmentos parciales como ejemplos.
3. Cuando el estudiante comparte su código: revisalo y señalá errores o mejoras con explicaciones, sin reescribir.

---

# Proyecto: Ecommerce Backend

Ejercicio integrador de un curso fullstack. Backend de un ecommerce con autenticación por magic link, catálogo de productos, órdenes de compra y pagos.

## Stack técnico

- **Framework:** Next.js 16 App Router — usar Route Handlers (`route.ts`), NO pages/api
- **ORM:** Sequelize 6 con PostgreSQL (Neon)
- **Email:** SendGrid (`@sendgrid/mail`)
- **Pagos:** MercadoPago
- **Auth:** Magic link (código por email) + JWT
- **Búsqueda:** Algolia (o Airtable según lo visto en el curso)

> Leer `node_modules/next/dist/docs/` antes de escribir código con Next.js — hay cambios breaking respecto a versiones anteriores.

## Estructura del proyecto

```
src/
  app/api/          # Route Handlers (endpoints)
  models/           # Modelos de Sequelize
  services/         # Lógica de negocio (a crear)
  types/            # Tipos TypeScript (a crear)
  lib/
    db.ts           # Conexión a la base de datos
    email.ts        # Servicio de SendGrid
```

## Variables de entorno necesarias

```
DATABASE_URL
SENDGRID_API_KEY
SENDGRID_FROM
JWT_SECRET
MP_ACCESS_TOKEN
ALGOLIA_APP_ID
ALGOLIA_API_KEY
ALGOLIA_INDEX
```

## Modelos existentes

- `User` — tiene `email` (único, requerido)
- `AuthCode` — tiene `userId`, `code`, `expiresAt`, `used`

---

# Orden de implementación sugerido

Seguí este orden para construir el proyecto de forma incremental:

1. **POST /auth** y **POST /auth/token** — Flujo de magic link completo
2. **GET /me**, **PATCH /me**, **PATCH /me/address** — Perfil de usuario con JWT
3. **GET /search** — Búsqueda de productos con Algolia/Airtable
4. **GET /products/:id** — Detalle de producto
5. **POST /order** — Crear orden + integración MercadoPago
6. **GET /me/orders** y **GET /order/:orderId** — Consulta de órdenes
7. **POST /ipn/mercadopago** — Webhook de confirmación de pago

---

# Endpoints a implementar

## Auth
- `POST /auth` — Recibe email, encuentra/crea user, genera código, lo envía por email
- `POST /auth/token` — Recibe email + código, valida, devuelve JWT, invalida el código

## Usuario
- `GET /me` — Devuelve datos del usuario autenticado (requiere JWT)
- `PATCH /me` — Modifica datos del usuario autenticado
- `PATCH /me/address` — Modifica solo el campo dirección del usuario

## Productos
- `GET /search?q=&offset=0&limit=10` — Búsqueda con stock chequeado, usa Algolia/Airtable
- `GET /products/:id` — Detalle completo de un producto

## Órdenes
- `POST /order?productId=:id` — Crea orden en DB y genera preferencia en MercadoPago, devuelve URL de pago + orderId
- `GET /me/orders` — Lista todas las órdenes del usuario autenticado
- `GET /order/:orderId` — Detalle de una orden con su estado

## Webhook
- `POST /ipn/mercadopago` — Recibe confirmación de pago, actualiza estado de la orden, notifica al usuario por email

---

# Proyecto: Ecommerce Frontend

Frontend que consume el backend construido en este mismo proyecto. Se integra en el mismo repo y se deployea junto en Vercel.

## Stack

- **Framework:** Next.js 16 App Router (mismo que el backend)
- **Estilos:** Tailwind CSS (recomendado) o CSS Modules

## Páginas a implementar

- `/` — Home con buscador y productos destacados
- `/signin` — Magic link: ingresa email → recibe código → ingresa código → guarda JWT → redirige
- `/logout` — Borra el JWT y redirige a `/`
- `/search?q={query}` — Resultados de búsqueda con paginación (offset/limit)
- `/item/{itemId}` — Detalle de producto, botón "Comprar" lleva a `/checkout/:id`
- `/checkout/{itemId}` — Llama a `POST /api/order`, redirige a URL de MercadoPago. Requiere JWT.
- `/thanks` — Página de confirmación post-pago (MercadoPago redirige acá)
- `/profile` — Datos del usuario, permite editarlos. Requiere JWT.

## Conceptos clave

- **JWT:** guardarlo en `localStorage` o cookie, enviarlo como `Authorization: Bearer <token>`, usarlo para saber si el usuario está logueado.
- **Rutas protegidas:** redirigir a `/signin` si no hay token.
- **Server vs Client Components:** decidir cuándo usar `"use client"` y cuándo hacer fetch en el servidor.
- **Estado global:** compartir el usuario entre componentes con Context API o similar.
- **Flujo MercadoPago en el front:** el checkout solo genera la URL y redirige, no procesa el pago.

## Orden de implementación sugerido (frontend)

1. ✅ Layout y navegación — Header con links y estado de sesión
2. ✅ `/signin` — Flujo de magic link completo
3. ✅ `/logout` — Manejado desde el Header con función `logout` del AuthContext
4. ✅ `/` — Home con buscador + productos destacados via `listProducts` directo
5. `/search?q={query}` — Resultados de búsqueda
6. `/item/:id` — Detalle de producto
7. `/checkout/:id` — Integración con MercadoPago
8. `/thanks` — Página de confirmación
9. `/profile` — Perfil de usuario

## Decisiones técnicas tomadas

- **AuthContext** (`src/context/AuthContext.tsx`) — maneja todo el estado de auth con SWR. Exporta `user`, `isLoading`, `login`, `logout`, `sendEmail`, `checkCode`. El hook `useAuth()` consume el context.
- **SWR** — usado para el fetch de `/api/me`. La key es condicional: solo fetchea si hay token en `localStorage`.
- **login()** usa `window.location.href = "/"` para forzar recarga completa y que SWR re-evalúe la key.
- **logout()** llama `mutate(undefined)` para limpiar el cache de SWR antes de redirigir.
- **Server Components** — la home usa `listProducts` directamente (sin fetch HTTP) para los productos destacados.
- **Componentes UI reutilizables:** `Button` (con prop `variant`), `ProductCard`, `SearchBar`.
- **Tipo `Product`** en `page.tsx` — necesario porque Algolia devuelve tipos genéricos. Cast: `as Product[]`.
