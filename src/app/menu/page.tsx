import type { Metadata } from "next";
import Image from "next/image";
import { CarruselFotos } from "@/components/carrusel-fotos";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { fotos, menu, sitio } from "@/lib/sitio";

export const metadata: Metadata = {
  title: "Menú",
  description: `Cafés, bebidas frías y repostería casera de ${sitio.nombre}.`,
};

export default function PaginaMenu() {
  return (
    <>
      <EncabezadoPagina
        titulo="Menú"
        texto="Preparado al momento, con los mejores granos del país. Acompaña con una repostería cuidadosamente seleccionada."
        foto={fotos.barra}
      />
      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-16">
        {menu.map((c, i) => (
          <section
            key={c.categoria}
            className="grid gap-8 md:grid-cols-5 md:items-center"
          >
            <div
              className={`relative aspect-square overflow-hidden rounded-3xl md:col-span-2 ${i % 2 ? "md:order-last" : ""}`}
            >
              {c.fotos && c.fotos.length > 1 ? (
                <CarruselFotos fotos={c.fotos} alt={c.categoria} />
              ) : (
                <Image
                  src={c.foto}
                  alt={c.categoria}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              )}
            </div>
            <div className="md:col-span-3">
              <h2 className="font-serif text-4xl font-semibold">
                {c.categoria}
              </h2>
              <ul className="mt-6 grid gap-5">
                {c.productos.map((p) => (
                  <li key={p.nombre} className="flex items-baseline gap-3">
                    <div>
                      <p className="font-semibold">{p.nombre}</p>
                      {p.detalle && (
                        <p className="text-cafe/60 text-sm">{p.detalle}</p>
                      )}
                    </div>
                    <span className="border-cafe/20 mb-1 flex-1 border-b border-dotted" />
                    <span className="text-tostado font-serif text-lg font-semibold whitespace-nowrap">
                      {sitio.moneda} {p.precio}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
