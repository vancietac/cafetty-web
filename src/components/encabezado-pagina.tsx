import Image from "next/image";

/** Encabezado de página interior con foto de fondo. */
export function EncabezadoPagina({
  titulo,
  texto,
  foto,
}: {
  titulo: string;
  texto?: string;
  foto: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={foto}
        alt=""
        fill
        priority
        className="-z-10 object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <div className="mx-auto max-w-6xl px-4 py-20 text-white sm:py-28">
        <h1 className="font-serif text-5xl font-semibold sm:text-6xl">
          {titulo}
        </h1>
        {texto && (
          <p className="mt-4 max-w-xl text-lg text-white/85">{texto}</p>
        )}
      </div>
    </section>
  );
}
