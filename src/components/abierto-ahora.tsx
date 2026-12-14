"use client";

import { useEffect, useState } from "react";
import { sitio } from "@/lib/sitio";

/** "Abierto ahora" / "Cerrado" según la hora de Bolivia (se calcula en el navegador). */
export function AbiertoAhora({ className = "" }: { className?: string }) {
  const [abierto, setAbierto] = useState<boolean | null>(null);

  useEffect(() => {
    const calcular = () => {
      const partes = new Intl.DateTimeFormat("en-US", {
        timeZone: sitio.zonaHoraria,
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const v = (t: string) => partes.find((p) => p.type === t)?.value ?? "";
      const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
        v("weekday"),
      );
      const hora = Number(v("hour")) + Number(v("minute")) / 60;
      const [abre, cierra] = sitio.horario[dia] ?? [0, 0];
      setAbierto(hora >= abre && hora < cierra);
    };
    calcular();
    const t = setInterval(calcular, 60_000);
    return () => clearInterval(t);
  }, []);

  if (abierto === null) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
        abierto
          ? "bg-emerald-100 text-emerald-800"
          : "bg-stone-200 text-stone-700"
      } ${className}`}
    >
      <span
        className={`size-2 rounded-full ${abierto ? "bg-emerald-500" : "bg-stone-500"}`}
      />
      {abierto ? "Abierto ahora" : "Cerrado ahora"}
    </span>
  );
}
