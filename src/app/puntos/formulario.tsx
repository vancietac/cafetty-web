"use client";

import { useActionState, useState } from "react";
import { Captcha } from "@/components/captcha";
import { enviarDetalle, verPuntos } from "./acciones";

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
          {resultado.correo ? (
            <EnviarDetalle
              key={`${resultado.identificador}-${intento}`}
              identificador={resultado.identificador}
              apellido={resultado.apellido}
              correo={resultado.correo}
            />
          ) : (
            <p className="text-crema/75 mt-6 text-sm">
              Para recibir el detalle de tus consumos por correo, pide en caja
              que registren tu correo.
            </p>
          )}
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

/** Botón "Enviar detalle": lo manda al correo registrado del socio, nunca a otro. */
function EnviarDetalle({
  identificador,
  apellido,
  correo,
}: {
  identificador: string;
  apellido: string;
  correo: string;
}) {
  const [resultado, accion, ocupado] = useActionState(enviarDetalle, null);
  const [intento, setIntento] = useState(0);
  const enviar = (formulario: FormData) => {
    setIntento((n) => n + 1);
    accion(formulario);
  };

  if (resultado?.ok)
    return (
      <p className="mt-6 text-sm" role="status">
        Te enviamos el detalle de los últimos 12 meses a {resultado.correo}.
      </p>
    );
  return (
    <form action={enviar} className="mt-6 grid justify-items-center gap-3">
      <input type="hidden" name="identificador" value={identificador} />
      <input type="hidden" name="apellido" value={apellido} />
      <Captcha key={intento} />
      <button
        type="submit"
        disabled={ocupado}
        className="border-crema/40 hover:bg-crema hover:text-cafe rounded-full border px-6 py-2 text-sm font-semibold transition disabled:opacity-60"
      >
        {ocupado ? "Enviando…" : "Enviar detalle a mi correo"}
      </button>
      <p className="text-crema/60 text-xs">
        Compras, canjes y ajustes de los últimos 12 meses, a {correo}.
      </p>
      {resultado && !resultado.ok && (
        <p role="alert" className="text-sm text-red-200">
          {resultado.error}
        </p>
      )}
    </form>
  );
}
