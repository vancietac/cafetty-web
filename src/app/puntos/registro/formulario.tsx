"use client";

import { useActionState, useState } from "react";
import { Captcha } from "@/components/captcha";
import { registrarse } from "./acciones";

const campo =
  "rounded-lg border border-cafe/20 focus:outline-tostado px-3 py-2 text-base font-normal";

export function FormularioRegistro() {
  const [resultado, accion, ocupado] = useActionState(registrarse, null);
  const [intento, setIntento] = useState(0);
  const enviar = (formulario: FormData) => {
    setIntento((n) => n + 1);
    accion(formulario);
  };

  if (resultado?.ok)
    return (
      <div
        className="bg-cafe text-crema rounded-3xl p-8 text-center"
        role="status"
      >
        <p className="font-serif text-2xl">¡Ya casi!</p>
        <p className="text-crema/85 mt-3">
          Te enviamos un enlace a <strong>{resultado.correo}</strong>. Ábrelo
          para confirmar tu registro; vence en 24 horas.
        </p>
        <p className="text-crema/60 mt-3 text-sm">
          Si no lo ves, revisa la carpeta de spam.
        </p>
      </div>
    );

  return (
    <form
      action={enviar}
      className="grid gap-4 rounded-3xl bg-white p-8 shadow-sm"
    >
      <label className="grid gap-1 text-sm font-medium">
        Identificador (carnet o NIT)
        <input
          name="identificador"
          required
          maxLength={30}
          autoComplete="off"
          autoCapitalize="none"
          className={campo}
        />
        <span className="text-cafe/60 text-xs font-normal">
          Con él consultarás tus puntos y te identificarás en caja.
        </span>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Nombre
        <input
          name="nombre"
          required
          maxLength={100}
          autoComplete="given-name"
          className={campo}
        />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Primer apellido
        <input
          name="apellido"
          required
          maxLength={100}
          autoComplete="family-name"
          className={campo}
        />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Correo electrónico
        <input
          name="correo"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          className={campo}
        />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Celular <span className="text-cafe/60 font-normal">(opcional)</span>
        <input
          name="celular"
          type="tel"
          maxLength={30}
          autoComplete="tel"
          className={campo}
        />
      </label>
      <Captcha key={intento} />
      <button
        type="submit"
        disabled={ocupado}
        className="bg-cafe text-crema hover:bg-tostado rounded-full px-6 py-3 font-semibold transition disabled:opacity-60"
      >
        {ocupado ? "Registrando…" : "Registrarme"}
      </button>
      {resultado && !resultado.ok && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-red-800 ring-1 ring-red-200"
        >
          {resultado.error}
        </p>
      )}
    </form>
  );
}
