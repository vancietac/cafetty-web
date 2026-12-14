import "server-only";

/**
 * Verifica con Cloudflare Turnstile que quien envía el formulario no sea un robot. Sin
 * TURNSTILE_SECRET_KEY (desarrollo o antes de configurarlo) no se verifica.
 */
export async function verificarCaptcha(
  token: string | null,
  ip: string,
): Promise<boolean> {
  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto) return true;
  if (!token) return false;
  try {
    const r = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: secreto,
          response: token,
          remoteip: ip,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    const d = (await r.json()) as { success?: boolean };
    return d.success === true;
  } catch (e) {
    console.error("Turnstile:", e);
    return false;
  }
}
