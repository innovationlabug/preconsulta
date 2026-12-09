"use client";

import { useEffect, useRef } from "react";
import { AVISO_GINECO } from "@/lib/ficha";

// Ventana que se muestra una vez, justo antes de las preguntas de salud de la mujer
// (mujeres de más de 15 años), para explicar por qué son necesarias. Decisión 21.
export default function AvisoGineco({ abierto, onContinuar }) {
  const ref = useRef(null);

  useEffect(() => {
    if (abierto) ref.current?.focus();
  }, [abierto]);

  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0E2A33]/50 sm:items-center sm:p-4">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="aviso-gineco-titulo"
        aria-describedby="aviso-gineco-texto"
        tabIndex={-1}
        data-aviso-gineco
        className="flex max-h-[92dvh] w-full max-w-md flex-col rounded-t-3xl bg-white shadow-xl focus:outline-none sm:rounded-3xl"
      >
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 pb-2">
          <h2 id="aviso-gineco-titulo" className="text-xl leading-tight font-semibold text-tinta">
            {AVISO_GINECO.titulo}
          </h2>
          <p id="aviso-gineco-texto" className="mt-4 text-base leading-relaxed text-slate-700">
            {AVISO_GINECO.texto}
          </p>
          <p className="mt-3 rounded-xl border border-borde bg-slate-50 px-4 py-3 text-base text-slate-700">
            {AVISO_GINECO.nota}
          </p>
        </div>
        <div className="border-t border-borde px-6 pt-4 pb-6">
          <button
            type="button"
            onClick={onContinuar}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-marca px-5 text-base font-semibold text-white hover:bg-marca-oscuro focus:outline-none focus:ring-4 focus:ring-marca/30"
          >
            Entendido, continuar
          </button>
        </div>
      </div>
    </div>
  );
}
