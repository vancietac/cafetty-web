import type { Metadata } from "next";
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
      <section className="mx-auto max-w-md px-4 py-12">
        <FormularioPuntos />
      </section>
    </>
  );
}
