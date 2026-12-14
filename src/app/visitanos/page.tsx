import type { Metadata } from "next";
import { AbiertoAhora } from "@/components/abierto-ahora";
import { IconoWhatsapp } from "@/components/boton-whatsapp";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { enlaceWhatsapp, fotos, sitio } from "@/lib/sitio";

export const metadata: Metadata = {
  title: "Visítanos",
  description: `Dirección y horarios de ${sitio.nombre} en ${sitio.ciudad}.`,
};

export default function PaginaVisitanos() {
  const mapa = encodeURIComponent(sitio.mapa);
  return (
    <>
      <EncabezadoPagina
        titulo="Visítanos"
        texto={sitio.direccion}
        foto={fotos.local[0]}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <AbiertoAhora />
          <h2 className="mt-6 font-serif text-3xl font-semibold">Horarios</h2>
          <ul className="mt-3 grid gap-1 text-lg">
            {sitio.horarios.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <h2 className="mt-8 font-serif text-3xl font-semibold">Dirección</h2>
          <p className="mt-3 text-lg">{sitio.direccion}</p>
          <p className="text-cafe/70">{sitio.referencia}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cafe text-crema hover:bg-tostado rounded-full px-6 py-3 font-semibold transition"
            >
              Abrir en Google Maps
            </a>
            <a
              href={enlaceWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white"
            >
              <IconoWhatsapp className="size-5" /> WhatsApp
            </a>
          </div>
        </div>
        <iframe
          title={`Mapa de ${sitio.nombre}`}
          src={`https://www.google.com/maps?q=${mapa}&z=17&output=embed`}
          className="aspect-square w-full rounded-3xl border-0 shadow-sm"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
