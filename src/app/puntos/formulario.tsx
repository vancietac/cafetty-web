"use client";

import { useActionState, useState } from "react";
import { Captcha } from "@/components/captcha";
import { verPuntos } from "./acciones";

export function FormularioPuntos() {
  const [resultado, accion, ocupado] = useActionState(verPuntos, null);
  // El token del captcha sirve una sola vez: al enviar (ya leído en el formulario) se pide otro.
  const [intento, setIntento] = useState(0);
  const enviar = (formulario: FormData) => {
    setIntento((n) => n + 1);
    accion(formulario);
  };

  return (
    <div className="grid gap-6">
      <form
        action={enviar}
        className="grid gap-4 rounded-3xl bg-white p-8 shadow-sm"
      >
        <label className="grid gap-1 text-sm font-medium">
          Identificador del club
          <input
            name="identificador"
            required
            maxLength={30}
            autoComplete="off"
            autoCapitalize="none"
            className="rounded-lg border border-cafe/20 focus:outline-tostado px-3 py-2 text-base font-normal"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Primer apellido
          <input
            name="apellido"
            required
            maxLength={100}
            autoComplete="family-name"
            className="rounded-lg border border-cafe/20 focus:outline-tostado px-3 py-2 text-base font-normal"
          />
        </label>
        <Captcha key={intento} />
        <button
          type="submit"
          disabled={ocupado}
          className="bg-cafe text-crema hover:bg-tostado rounded-full px-6 py-3 font-semibold transition disabled:opacity-60"
        >
          {ocupado ? "Consultando…" : "Ver mis puntos"}
        </button>
      </form>

      {resultado?.ok && (
        <div
          className="bg-cafe text-crema rounded-3xl p-8 text-center"
          aria-live="polite"
        >
          <p className="font-serif text-2xl">Hola, {resultado.nombre}</p>
          <p className="mt-2 text-caramelo font-serif text-7xl font-semibold tabular-nums">
            {new Intl.NumberFormat("es-BO", {
              maximumFractionDigits: 1,
            }).format(resultado.puntos)}
          </p>
          <p className="text-crema/75">
            {resultado.puntos === 1 ? "punto acumulado" : "puntos acumulados"}
          </p>
        </div>
      )}
      {resultado && !resultado.ok && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-red-800 ring-1 ring-red-200"
        >
          {resultado.error}
        </p>
      )}
    </div>
  );
}
