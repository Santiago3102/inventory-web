# AGENTS.md

Instrucciones para agentes de código y colaboradores que trabajen en este repositorio.

## Qué es este proyecto

Front de inventario hecho con Next.js 16 (App Router, JavaScript) que consume la Inventory API (FastAPI) desplegada en Render. La interfaz está en español.

Esta versión de Next.js puede diferir de lo que recuerdes de versiones anteriores. Ante la duda sobre una API o convención, consulta la documentación en https://nextjs.org/docs antes de asumir.

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # desarrollo en http://localhost:3000
npm run build    # build de producción (es lo que ejecuta Vercel)
npm run lint     # ESLint
```

Antes de dar un cambio por terminado, `npm run lint` y `npm run build` deben pasar sin errores.

## Variables de entorno

- `API_URL`: URL base de la Inventory API, sin barra final. Va en `.env.local` y en Vercel.
- `.env.local` nunca se sube al repositorio. No imprimir ni copiar su contenido en commits o mensajes.

## Estructura

- `src/app/`: rutas, layout y providers
- `src/components/`: componentes agrupados por dominio (`products`, `history`, `alerts`, `layout`) y `ui` para piezas genéricas reutilizables
- `src/context/`: estado global (alertas y toast)
- `src/hooks/`: hooks de datos (`useProducts`, `useHistory`)
- `src/services/`: una función por endpoint de la API, agrupadas por dominio
- `src/lib/`: `apiClient.js`, utilidades de formato y exportación a CSV

## Convenciones

- Se usa JavaScript, no TypeScript. El alias `@/` apunta a `src/`.
- Los componentes con estado, efectos o eventos del navegador llevan `"use client"` en la primera línea.
- Las llamadas a la API pasan siempre por `src/services/` y `src/lib/apiClient.js`. No usar `fetch` directo dentro de componentes ni cambiar las rutas para llamar a Render desde el navegador.
- El navegador llama a `/api/...`; `next.config.mjs` reenvía esas peticiones a `API_URL`. Así se evita CORS.
- Estilos: Bootstrap 5 para el layout, variables de diseño en `src/app/globals.css` y CSS Modules junto a cada componente (`Componente.module.css`). Reutilizar los tokens de `globals.css` en vez de escribir colores sueltos.
- Los textos visibles para el usuario van en español.
- Guardar siempre los archivos en UTF-8 para no dañar los acentos.

## Reglas de la API que la interfaz debe respetar

- `current_stock` solo cambia mediante movimientos (`POST /api/movements/entries` y `/exits`). Al editar un producto se envían `name`, `sku` y `minimum_stock`, nunca el stock.
- Los campos numéricos se envían como números (`Number(...)`), no como strings; si no, la API responde 422.
- Una salida mayor al stock disponible falla, y un producto con movimientos no se puede eliminar. Mostrar siempre el mensaje de error que devuelve la API.
- Los errores de FastAPI traen `detail` como texto o como arreglo de objetos con `msg`; `apiClient.js` ya los normaliza.
- La API gratuita de Render se duerme. Las primeras peticiones pueden tardar hasta un minuto, por lo que las vistas deben mostrar un estado de carga claro.

## Qué no hacer

- No activar `cacheComponents` en `next.config.mjs`: obliga a envolver en `<Suspense>` todo componente que use `usePathname()` o `useParams()` y rompe el build de las rutas dinámicas.
- No agregar dependencias nuevas sin necesidad. Instalarlas con npm y mantener `package-lock.json` actualizado.
- No subir `node_modules`, `.next` ni archivos `.env*`.

## Git y commits

- Solo existe la rama `master`: cada tarea va en su propia rama, se sube y se hace merge al terminar.
- Mensajes cortos en español con prefijo: `feat:`, `fix:`, `chore:`, `docs:`.
- Un commit por funcionalidad, con el menor número de archivos posible.