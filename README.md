# Ecommerce Backend

Backend de un ecommerce con autenticación por magic link, catálogo de productos, órdenes de compra y pagos con MercadoPago.

## Stack

- Next.js 16 App Router
- Sequelize + PostgreSQL (Neon)
- SendGrid
- MercadoPago
- Algolia

## Postman Collection

[Ver endpoints en Postman](https://tfango-4567747.postman.co/workspace/Emanuel-Bustos's-Workspace~2f10cb4d-1ccc-4cfd-8f2a-96402933ca4b/collection/49593379-b97e9116-5340-43a0-8cc7-aacf30c1e827?action=share&creator=49593379&active-environment=49593379-235750ac-e268-475a-99e0-59373884ae00)

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth` | Envía código de acceso al email |
| POST | `/api/auth/token` | Valida el código y devuelve JWT |
| GET | `/api/me` | Devuelve datos del usuario autenticado |
| PATCH | `/api/me` | Modifica datos del usuario |
| PATCH | `/api/me/address` | Modifica la dirección del usuario |
| GET | `/api/search` | Busca productos en Algolia |
| GET | `/api/products/:id` | Detalle de un producto |
| POST | `/api/order` | Crea una orden y devuelve URL de pago de MercadoPago |
| GET | `/api/me/orders` | Lista todas las órdenes del usuario |
| GET | `/api/order/:orderId` | Detalle de una orden |
| POST | `/api/ipn/mercadopago` | Webhook de confirmación de pago |

## Variables de entorno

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

## Instalación

```bash
npm install
npm run db:sync
npm run dev
```