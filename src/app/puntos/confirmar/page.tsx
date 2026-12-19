import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { confirmarRegistro } from "@/lib/puntos";
import { fotos } from "@/lib/sitio";

export const metadata: Metadata = {
  title: "Confirmar registro",
  robots: { index: false },
};

/** Página del enlace del correo de registro: confirma y crea al socio. */
export default async function PaginaConfirmar({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>;
}) {
  const { t } = await searchParams;
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "desconocida";
  const r =
    typeof t === "string" && t.length > 0 && t.length <= 100
      ? await confirmarRegistro(t, ip)
      : { ok: false as const, error: "El enlace no es válido." };

  return (
    <>
      <EncabezadoPagina
        titulo="Club Cafetty"
        texto="Confirmación de registro"
        foto={fotos.granos}
      />
      <section className="mx-auto max-w-md px-4 py-12">
        {r.ok ? (
          <div className="bg-cafe text-crema rounded-3xl p-8 text-center">
            <p className="font-serif text-2xl">¡Bienvenido, {r.nombre}!</p>
            <p className="text-crema/85 mt-3">
              Ya eres parte del club. Da tu identificador{" "}
              <strong>{r.identificador}</strong> en caja para acumular puntos.
            </p>
            <Link
              href="/puntos"
              className="border-crema/40 hover:bg-crema hover:text-cafe mt-6 inline-block rounded-full border px-6 py-2 text-sm font-semibold transition"
            >
              Ver mis puntos
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 text-center">
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-4 text-red-800 ring-1 ring-red-200"
            >
              {r.error}
            </p>
            <Link
              href="/puntos/registro"
              className="text-tostado font-semibold underline"
            >
              Volver al registro
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
