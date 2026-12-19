import type { Metadata } from "next";
import Link from "next/link";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { fotos } from "@/lib/sitio";
import { FormularioRegistro } from "./formulario";

export const metadata: Metadata = { title: "Únete al club" };

export default function PaginaRegistro() {
  return (
    <>
      <EncabezadoPagina
        titulo="Únete al club"
        texto="Regístrate y acumula puntos con cada compra."
        foto={fotos.granos}
      />
      <section className="mx-auto grid max-w-md gap-6 px-4 py-12">
        <FormularioRegistro />
        <p className="text-cafe/70 text-center text-sm">
          ¿Ya eres socio?{" "}
          <Link href="/puntos" className="text-tostado font-semibold underline">
            Consulta tus puntos
          </Link>
        </p>
      </section>
    </>
  );
}
