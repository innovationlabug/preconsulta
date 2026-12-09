// Reglas para decidir qué preguntas de la IA llegan al paciente.
import { CAMPOS_BASE, camposPreguntables, PREGUNTA_DUDAS, preguntasGineco, PRIORIDAD } from "./ficha.js";

export const MAX_PREGUNTAS = 5;
export const MAX_RONDAS = 3; // rondas de preguntas como máximo, para no cansar al paciente

// Se queda solo con preguntas útiles: de un campo válido para el modo, que siga vacío,
// que no se haya preguntado antes y sin repetir. En control se permite además una
// pregunta para confirmar la ficha base. Quedan en el orden de prioridad.
// Preguntas obligatorias que pone la app, no la IA, en la última ronda o cuando la IA ya no
// pregunta nada: las de salud de la mujer (juntas, decisión 21) y al final "Preguntas para el
// médico" (decisión 18). Caben dentro de las 5 de la ronda: quitan las de menor prioridad.
export function filtrarPreguntas(preguntas, { modo, ficha, yaPreguntados, perfil = {}, ultima = false, deUsted = false }) {
  const permitidos = new Set(camposPreguntables(modo, perfil, { paraIA: true }));
  const preguntados = new Set(yaPreguntados);
  const vistas = new Set();
  let confirmacionBase = false;
  const utiles = [];
  for (const item of Array.isArray(preguntas) ? preguntas : []) {
    const campo = String(item?.campo || "");
    const pregunta = String(item?.pregunta || "").trim();
    if (!pregunta || !permitidos.has(campo) || preguntados.has(campo) || vistas.has(campo)) continue;
    const vacio = !ficha[campo];
    const confirmaBase = modo === "control" && CAMPOS_BASE.includes(campo) && !vacio;
    if (!vacio && !(confirmaBase && !confirmacionBase)) continue;
    if (confirmaBase) confirmacionBase = true;
    vistas.add(campo);
    utiles.push({ campo, pregunta: pregunta.slice(0, 300) });
  }
  utiles.sort((a, b) => PRIORIDAD.indexOf(a.campo) - PRIORIDAD.indexOf(b.campo));
  const lista = utiles.slice(0, MAX_PREGUNTAS);
  if (!ultima && lista.length > 0) return lista;

  const todos = new Set(camposPreguntables(modo, perfil));
  const falta = (campo) => todos.has(campo) && !preguntados.has(campo) && !ficha[campo];
  const obligatorias = [
    ...preguntasGineco({ deUsted }).filter((p) => falta(p.campo)),
    ...(falta("dudas") ? [{ campo: "dudas", pregunta: PREGUNTA_DUDAS }] : []),
  ];
  const sinRepetir = lista.filter((p) => !obligatorias.some((o) => o.campo === p.campo));
  return [...sinRepetir.slice(0, Math.max(0, MAX_PREGUNTAS - obligatorias.length)), ...obligatorias];
}
