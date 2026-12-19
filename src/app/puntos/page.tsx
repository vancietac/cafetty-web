import type { Metadata } from "next";
import Link from "next/link";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { fotos } from "@/lib/sitio";
import { FormularioPuntos } from "./formulario";

export const metadata: Metadata = { title: "Mis puntos" };

export default function PaginaPuntos() {
  return (
    <>
      <EncabezadoPagina
        titulo="Mis puntos"
        texto="Escribe tu identificador del club y tu primer apellido."
        foto={fotos.granos}
      />
      <section className="mx-auto grid max-w-md gap-6 px-4 py-12">
        <FormularioPuntos />
        <p className="text-cafe/70 text-center text-sm">
          ¿Aún no eres parte del club?{" "}
          <Link
            href="/puntos/registro"
            className="text-tostado font-semibold underline"
          >
            Regístrate
          </Link>
        </p>
      </section>
    </>
  );
}
