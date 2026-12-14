# Sitio web de Cafetty

Sitio público de la cafetería: inicio, menú, club de clientes, "Mis puntos" y visítanos.

- `pnpm install` y `pnpm dev -p 3001` (la aplicación usa el 3000).
- Copiar `.env.example` a `.env.local` y completar la clave del sitio web (en la aplicación: Configuración → Club → Generar clave).
- El contenido (datos del local y menú) está en `src/lib/sitio.ts`; por ahora es de relleno.

## Mis puntos

El navegador envía el formulario a una acción del servidor del sitio (`src/app/puntos/acciones.ts`), que llama a `POST /api/club/puntos` de la aplicación con la clave secreta y la IP del visitante. La clave nunca llega al navegador. La aplicación exige identificador y primer apellido, devuelve solo el nombre de pila y los puntos, y limita las consultas por IP y por empresa.

El formulario usa el captcha de Cloudflare Turnstile (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY`; sin ellas no hay captcha). En local se usan las claves de prueba de Cloudflare (ver `.env.example`).

## Contenido de relleno

Todo el contenido de `src/lib/sitio.ts` es de relleno: datos del local, textos, menú, reseñas y fotos. Las fotos vienen de Unsplash (licencia libre); las reales se ponen en `public/fotos/` y se cambian las rutas en `fotos`, `destacados` y `menu`.
