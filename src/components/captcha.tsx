"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opciones: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

const SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function cargarScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  const existente = document.querySelector<HTMLScriptElement>(
    `script[src="${SCRIPT}"]`,
  );
  return new Promise((resolve) => {
    const s =
      existente ??
      Object.assign(document.createElement("script"), {
        src: SCRIPT,
        async: true,
      });
    s.addEventListener("load", () => resolve());
    if (!existente) document.head.appendChild(s);
  });
}

/**
 * Captcha de Cloudflare Turnstile (casi siempre invisible). Agrega al formulario el campo
 * `cf-turnstile-response`, que el servidor verifica. Sin clave pública no se muestra.
 */
export function Captcha() {
  const contenedor = useRef<HTMLDivElement>(null);
  const clave = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!clave) return;
    let id: string | undefined;
    let activo = true;
    cargarScript().then(() => {
      if (!activo || !contenedor.current || !window.turnstile) return;
      id = window.turnstile.render(contenedor.current, {
        sitekey: clave,
        language: "es",
        appearance: "interaction-only",
      });
    });
    return () => {
      activo = false;
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [clave]);

  if (!clave) return null;
  return <div ref={contenedor} />;
}
