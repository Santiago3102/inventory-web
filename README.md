# Inventario Simple

Aplicación web para llevar el inventario de un negocio pequeño: catálogo de productos, entradas y salidas de stock, historial de movimientos y alertas cuando algo se está acabando. Es el front de la **Inventory API** (FastAPI) y lo hicimos para el curso de Laboratorio de Ingeniería de Software de la UTP.

**Pruébala aquí:** [inventory-web-mr9n.vercel.app](https://inventory-web-mr9n.vercel.app/)

> Ojo: la API corre en el plan gratuito de Render y se duerme cuando nadie la usa. La primera vez que entres puede tardar hasta un minuto en responder; después va normal.

## Qué se puede hacer

- Ver el listado de productos, buscar por nombre o SKU y filtrar los que tienen poco stock
- Crear, editar y eliminar productos
- Registrar entradas y salidas de stock (si intentas sacar más de lo que hay, la app te avisa y no lo permite)
- Consultar el historial de movimientos de cada producto y exportarlo a CSV
- Ver las alertas de reposición: productos cuyo stock actual es menor o igual al mínimo
- Avisos tipo toast y estados de carga, error y lista vacía en todas las vistas

## Con qué está hecho

- Next.js 16 (App Router y Turbopack) y React
- JavaScript, sin TypeScript
- Bootstrap 5 y CSS Modules
- ESLint

## Para correrlo en tu computador

Necesitas Node.js 20.19 o superior (o 22.13+) y npm 10 o superior.

```bash
git clone https://github.com/Santiago3102/inventory-web.git
cd inventory-web
npm install
```

Después crea un archivo `.env.local` en la raíz del proyecto (junto al `package.json`) con una sola línea, sin barra al final:

```
API_URL=https://inventory-api-krf7.onrender.com
```

Ese archivo no se sube al repositorio, así que cada quien tiene que crear el suyo.

Ya con eso puedes usar estos comandos:

```bash
npm run dev      # desarrollo en http://localhost:3000
npm run build    # build de producción
npm run start    # sirve el build de producción
npm run lint     # revisa el código con ESLint
```

Si vas a hacer una demo, abre primero `/api/health` para despertar la API y no te quedes esperando en vivo.

## Cómo habla con la API

El navegador nunca le pega directo a Render. Todas las peticiones van a `/api/...` en el mismo dominio y `next.config.mjs` las reenvía a la URL que pusiste en `API_URL`:

```
Navegador -> /api/products -> Next.js (rewrite) -> https://inventory-api-krf7.onrender.com/api/products
```

Con esto nos ahorramos los problemas de CORS, tanto en local como en Vercel.

### Endpoints que usa la app

| Acción | Método y ruta |
| --- | --- |
| Estado de la API | `GET /api/health` |
| Listar productos | `GET /api/products` |
| Crear producto | `POST /api/products` |
| Editar producto | `PUT /api/products/{id}` |
| Eliminar producto | `DELETE /api/products/{id}` |
| Alertas de stock bajo | `GET /api/alerts` |
| Registrar entrada | `POST /api/movements/entries` |
| Registrar salida | `POST /api/movements/exits` |
| Historial de un producto | `GET /api/history/{id}` |

Un par de reglas que conviene saber: el stock actual solo cambia con movimientos (al editar un producto no se envía `current_stock`), y un producto que ya tiene movimientos no se puede eliminar.

## Cómo está organizado

```
src/
  app/                 rutas (App Router), layout y providers
    alerts/            /alerts
    history/           /history y /history/[id]
    products/          /products/new y /products/[id]/edit
  components/
    alerts/            tabla de alertas
    history/           tabla de historial
    layout/            barra de navegación
    products/          tabla, formulario y modales de productos
    ui/                componentes reutilizables (Modal, PageHeader, etc.)
  context/             estado global: alertas y toast
  hooks/               useProducts, useHistory
  lib/                 apiClient, formato y exportación a CSV
  services/            funciones que llaman a la API, agrupadas por dominio
```

## Despliegue en Vercel

1. Sube el repositorio a GitHub e impórtalo en Vercel (Add New → Project). Vercel detecta Next.js solo.
2. Antes de desplegar, agrega la variable de entorno `API_URL` con el valor `https://inventory-api-krf7.onrender.com`.
3. Despliega. Si después agregas o cambias la variable, haz un Redeploy, porque los rewrites se calculan al compilar.
4. Revisa que `https://tu-proyecto.vercel.app/api/health` responda.

## Si vas a colaborar

Las reglas del proyecto (estructura, convenciones, formato de commits) están en [AGENTS.md](./AGENTS.md). Aplican igual para personas que para herramientas de código.

## Equipo

- Santiago Gómez Ramírez
- Juan Diego Gil Arango
- Juan David Román Marín

Proyecto del curso Laboratorio de Ingeniería de Software, Universidad Tecnológica de Pereira, 2026.