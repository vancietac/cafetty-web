"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Fotos en un cuadro, con flechas y puntos para pasarlas en orden. Avanza sola cada 7 s;
 * al cambiar de foto a mano, el conteo vuelve a empezar.
 */
export function CarruselFotos({
  fotos,
  alt,
}: {
  fotos: string[];
  alt: string;
}) {
  const [actual, setActual] = useState(0);
  const ir = (i: number) => setActual((i + fotos.length) % fotos.length);

  useEffect(() => {
    const t = setTimeout(() => setActual((a) => (a + 1) % fotos.length), 7_000);
    return () => clearTimeout(t);
  }, [actual, fotos.length]);

  return (
    <div className="relative h-full w-full">
      {fotos.map((f, i) => (
        <Image
          key={f}
          src={f}
          alt={`${alt} (${i + 1} de ${fotos.length})`}
          fill
          className={`object-cover transition-opacity duration-500 ${i === actual ? "opacity-100" : "opacity-0"}`}
          sizes="(min-width: 768px) 40vw, 100vw"
          aria-hidden={i !== actual}
        />
      ))}
      <button
        type="button"
        onClick={() => ir(actual - 1)}
        aria-label="Foto anterior"
        className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/40 px-3 py-1 text-2xl text-white hover:bg-black/60"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => ir(actual + 1)}
        aria-label="Foto siguiente"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/40 px-3 py-1 text-2xl text-white hover:bg-black/60"
      >
        ›
      </button>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {fotos.map((f, i) => (
          <button
            key={f}
            type="button"
            onClick={() => ir(i)}
            aria-label={`Ver foto ${i + 1}`}
            aria-current={i === actual}
            className={`h-2.5 w-2.5 rounded-full ${i === actual ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}
