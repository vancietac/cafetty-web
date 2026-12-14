"use server";

import { headers } from "next/headers";
import { verificarCaptcha } from "@/lib/captcha";
import { consulta, consultarPuntos, type ResultadoPuntos } from "@/lib/puntos";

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
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "desconocida";
  const token = formulario.get("cf-turnstile-response");
  if (!(await verificarCaptcha(typeof token === "string" ? token : null, ip))) {
    return {
      ok: false,
      error: "No pudimos verificar que no eres un robot. Inténtalo de nuevo.",
    };
  }
  return consultarPuntos(datos.data, ip);
}
