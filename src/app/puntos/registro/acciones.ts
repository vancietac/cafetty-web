"use server";

import { headers } from "next/headers";
import { verificarCaptcha } from "@/lib/captcha";
import {
  registro,
  solicitarRegistro,
  type ResultadoRegistro,
} from "@/lib/puntos";

/** Registro al club: valida, pasa el captcha y pide el correo de confirmación. */
export async function registrarse(
  _anterior: ResultadoRegistro | null,
  formulario: FormData,
): Promise<ResultadoRegistro> {
  const datos = registro.safeParse({
    identificador: formulario.get("identificador") ?? "",
    nombre: formulario.get("nombre") ?? "",
    apellido: formulario.get("apellido") ?? "",
    correo: formulario.get("correo") ?? "",
    celular: formulario.get("celular") ?? "",
  });
  if (!datos.success)
    return { ok: false, error: datos.error.issues[0].message };

  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "desconocida";
  const token = formulario.get("cf-turnstile-response");
  if (!(await verificarCaptcha(typeof token === "string" ? token : null, ip)))
    return {
      ok: false,
      error: "No pudimos verificar que no eres un robot. Inténtalo de nuevo.",
    };

  // Página de confirmación de este mismo sitio (dominio de la visita).
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const protocolo =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  return solicitarRegistro(
    datos.data,
    `${protocolo}://${host}/puntos/confirmar`,
    ip,
  );
}
