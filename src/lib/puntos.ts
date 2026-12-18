import "server-only";
import { z } from "zod";

/**
 * Consulta de puntos del club en la aplicación de la cafetería, desde el servidor del sitio:
 * la clave nunca llega al navegador.
 */
// Tolera espacios y una "/" al final (errores comunes al copiar los valores en Vercel).
const config = z.object({
  CAFETERIA_API_URL: z
    .string()
    .trim()
    .transform((v) => v.replace(/\/+$/, ""))
    .pipe(z.url()),
  CLUB_EMPRESA: z
    .string()
    .trim()
    .transform((v) => v.replace(/\/+$/, "").toLowerCase())
    .pipe(z.string().min(1)),
  CLUB_API_KEY: z.string().trim().min(32),
});

export const consulta = z.object({
  identificador: z.string().trim().min(1, "Escribe tu identificador").max(30),
  apellido: z.string().trim().min(1, "Escribe tu primer apellido").max(100),
});

export type ResultadoPuntos =
  | {
      ok: true;
      nombre: string;
      puntos: number;
      /** Correo registrado, oculto ("j***@gmail.com"); nulo si no tiene. */
      correo: string | null;
      /** Datos de la consulta, para pedir el detalle por correo sin volver a escribirlos. */
      identificador: string;
      apellido: string;
    }
  | { ok: false; error: string };

const mensajes: Record<number, string> = {
  404: "No encontramos un socio con ese identificador y apellido. Revisa los datos.",
  429: "Hiciste muchas consultas seguidas. Espera un minuto e inténtalo de nuevo.",
};

export async function consultarPuntos(
  datos: z.infer<typeof consulta>,
  ipVisitante: string,
): Promise<ResultadoPuntos> {
  const cfg = config.safeParse(process.env);
  // Sin conexión configurada con la aplicación (aún sin publicar): aviso, no error.
  if (!cfg.success) {
    return {
      ok: false,
      error:
        "La consulta de puntos estará disponible pronto. Pregunta en caja.",
    };
  }
  const c = cfg.data;
  try {
    const r = await fetch(new URL("/api/club/puntos", c.CAFETERIA_API_URL), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${c.CLUB_API_KEY}`,
        "Content-Type": "application/json",
        "X-Cliente-IP": ipVisitante,
      },
      body: JSON.stringify({ empresa: c.CLUB_EMPRESA, ...datos }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const d = (await r.json()) as {
        nombre: string;
        puntos: number;
        correo?: string | null;
      };
      return {
        ok: true,
        nombre: d.nombre,
        puntos: d.puntos,
        correo: d.correo ?? null,
        ...datos,
      };
    }
    if (r.status === 401)
      console.error("Consulta de puntos: clave del club rechazada");
    return {
      ok: false,
      error:
        mensajes[r.status] ??
        "No pudimos consultar tus puntos. Inténtalo más tarde.",
    };
  } catch (e) {
    console.error("Consulta de puntos:", e);
    return {
      ok: false,
      error: "No pudimos consultar tus puntos. Inténtalo más tarde.",
    };
  }
}

export type ResultadoDetalle =
  { ok: true; correo: string } | { ok: false; error: string };

const mensajesDetalle: Record<number, string> = {
  404: "No encontramos un socio con ese identificador y apellido.",
  409: "No tienes un correo registrado. Pide en caja que lo registren.",
  429: "Ya pediste el detalle varias veces. Inténtalo de nuevo mañana.",
};

/**
 * Pide a la aplicación que envíe el detalle de puntos (últimos 12 meses) al correo
 * registrado del socio. El correo lo decide la aplicación, nunca el visitante.
 */
export async function pedirDetalle(
  datos: z.infer<typeof consulta>,
  ipVisitante: string,
): Promise<ResultadoDetalle> {
  const cfg = config.safeParse(process.env);
  if (!cfg.success)
    return {
      ok: false,
      error: "El envío del detalle estará disponible pronto.",
    };
  const c = cfg.data;
  try {
    const r = await fetch(new URL("/api/club/detalle", c.CAFETERIA_API_URL), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${c.CLUB_API_KEY}`,
        "Content-Type": "application/json",
        "X-Cliente-IP": ipVisitante,
      },
      body: JSON.stringify({ empresa: c.CLUB_EMPRESA, ...datos }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (r.ok) {
      const d = (await r.json()) as { correo: string };
      return { ok: true, correo: d.correo };
    }
    if (r.status === 401)
      console.error("Detalle de puntos: clave del club rechazada");
    return {
      ok: false,
      error:
        mensajesDetalle[r.status] ??
        "No pudimos enviar el detalle. Inténtalo más tarde.",
    };
  } catch (e) {
    console.error("Detalle de puntos:", e);
    return {
      ok: false,
      error: "No pudimos enviar el detalle. Inténtalo más tarde.",
    };
  }
}

export type ProductoClub = {
  categoria: string;
  producto: string;
  puntos: number | null;
  canje: number | null;
};

/**
 * Productos que dan puntos o se canjean, desde la aplicación. Se guardan 5 minutos en caché
 * para no consultar la aplicación en cada visita. Nulo si no se pudo consultar.
 */
export async function productosClub(): Promise<ProductoClub[] | null> {
  const c = config.safeParse(process.env);
  if (!c.success) return null;
  try {
    const r = await fetch(
      new URL("/api/club/productos", c.data.CAFETERIA_API_URL),
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${c.data.CLUB_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ empresa: c.data.CLUB_EMPRESA }),
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!r.ok) {
      console.error("Productos del club: respuesta", r.status);
      return null;
    }
    return ((await r.json()) as { productos: ProductoClub[] }).productos;
  } catch (e) {
    console.error("Productos del club:", e);
    return null;
  }
}
