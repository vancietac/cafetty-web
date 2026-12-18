"use server";

import { headers } from "next/headers";
import { verificarCaptcha } from "@/lib/captcha";
import {
  consulta,
  consultarPuntos,
  pedirDetalle,
  type ResultadoDetalle,
  type ResultadoPuntos,
} from "@/lib/puntos";

export async function verPuntos(
  _anterior: ResultadoPuntos | null,
  formulario: FormData,
): Promise<ResultadoPuntos> {
  const datos = consulta.safeParse({
    identificador: formulario.get("identificador") ?? "",
    apellido: formulario.get("apellido") ?? "",
  });
  if (!datos.success)
    return { ok: false, error: datos.error.issues[0].message };
  const ip = await verificar(formulario);
  if (!ip) return { ok: false, error: errorCaptcha };
  return consultarPuntos(datos.data, ip);
}

/** Envía el detalle de puntos al correo registrado del socio consultado. */
export async function enviarDetalle(
  _anterior: ResultadoDetalle | null,
  formulario: FormData,
): Promise<ResultadoDetalle> {
  const datos = consulta.safeParse({
    identificador: formulario.get("identificador") ?? "",
    apellido: formulario.get("apellido") ?? "",
  });
  if (!datos.success)
    return { ok: false, error: datos.error.issues[0].message };
  const ip = await verificar(formulario);
  if (!ip) return { ok: false, error: errorCaptcha };
  return pedirDetalle(datos.data, ip);
}

const errorCaptcha =
  "No pudimos verificar que no eres un robot. Inténtalo de nuevo.";

/** IP del visitante si pasó el captcha; nulo si no. */
async function verificar(formulario: FormData) {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "desconocida";
  const token = formulario.get("cf-turnstile-response");
  return (await verificarCaptcha(typeof token === "string" ? token : null, ip))
    ? ip
    : null;
}
