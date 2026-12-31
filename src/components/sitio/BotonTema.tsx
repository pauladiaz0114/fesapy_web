"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { CLAVE_TEMA } from "@/lib/tema";

// Botón del encabezado para pasar del modo claro (por defecto) al oscuro y volver.
// El tema vive en el atributo data-tema de <html>; globals.css cambia los colores según él.

const esOscuro = () => document.documentElement.dataset.tema === "oscuro";

function aplicar(oscuro: boolean) {
  if (oscuro) document.documentElement.dataset.tema = "oscuro";
  else delete document.documentElement.dataset.tema;
}

// Avisa a React cada vez que cambia el atributo.
function suscribir(avisar: () => void) {
  const observador = new MutationObserver(avisar);
  observador.observe(document.documentElement, { attributeFilter: ["data-tema"] });
  return () => observador.disconnect();
}

export function BotonTema() {
  const oscuro = useSyncExternalStore(suscribir, esOscuro, () => false);

  // Seguro: si React vuelve a crear <html> (pasa en desarrollo), se aplica lo guardado.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem(CLAVE_TEMA) === "oscuro") aplicar(true);
    } catch {}
  }, []);

  const cambiar = () => {
    const nuevo = !esOscuro();
    aplicar(nuevo);
    try {
      localStorage.setItem(CLAVE_TEMA, nuevo ? "oscuro" : "claro");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={cambiar}
      aria-pressed={oscuro}
      aria-label="Modo oscuro"
      title={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="flex size-11 shrink-0 items-center justify-center rounded text-texto transition-colors duration-200 hover:text-acento"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-6"
      >
        {oscuro ? (
          // Sol: volver al modo claro.
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          // Luna: pasar al modo oscuro.
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  );
}
