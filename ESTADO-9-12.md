# Estado de cierre de la etapa 3 al 9 de diciembre de 2026

**PreConsulta**: el paciente prepara su ficha médica antes de la cita, por voz o por escrito, y se la envía a su médico o a su servicio de salud en PDF.
App: https://preconsulta-iota.vercel.app/ · Plan de la etapa: [SPEC.md](SPEC.md) · Estado anterior: [ESTADO-2-11](docs/estado/ESTADO-2-11.md) · Artículo: [docs/articulo](docs/articulo/articulo.md)

## Resumen

- La etapa 3 **se cierra con la app lista para pruebas con personal de salud**. Lo que falta para un piloto con pacientes reales está en [Pendiente](#pendiente).
- **Del SPEC, 6 de 11 cambios quedaron completos, 3 en parte y 2 pasan a la siguiente etapa.** Además se hicieron 5 cambios que pidió la gente. En total: el enlace y QR por servicio, el modo asistido, el consentimiento, la accesibilidad para adultos mayores, el botón de emergencia y las preguntas de salud de la mujer con un aviso.
- **Feedback acumulado:** 18 pacientes, 2 personas de enfermería y 1 médico. La recomendación de los pacientes subió de 7.4 a **7.7 de 10**, y **14 de 18** le mandarían la ficha a su médico.
- **Hallazgo principal:** en el IGSS la preconsulta de enfermería dura menos de 5 minutos y va a un sistema propio. El médico, en cambio, dice que más de la mitad de su consulta es preguntar. El valor parece estar en la **consulta médica**, sobre todo en clínicas privadas y con médicos independientes ([issue #4](https://github.com/innovationlabug/preconsulta/issues/4)).
- **Calidad:** 47 pruebas unitarias y 30 de punta a punta pasan. La auditoría con tres perfiles simulados no encuentra barreras y `npm audit` no reporta fallas.
- **Lo que no se alcanzó:** las metas de participación (8 de enfermería, 10 sesiones observadas, 20 pacientes con SUS) y el protocolo para el comité de ética.

## Lo que se hizo

| Commit | Fecha | Qué trae |
| --- | --- | --- |
| `4ebe1df` | 3/11 | SPEC de la etapa 3, auditoría de usabilidad y técnica, formulario de enfermería |
| `3396740`, `0e9828a` | 19 y 21/11 | Issues #1 y #2: enlace y QR del servicio, modo asistido, accesibilidad, consentimiento, límite de uso, "No se preguntó" |
| `15ae850` | 30/11 | Pantalla de emergencia: 122, 123, 125 y 110, y hospital cercano en Google Maps o Waze |
| `45b6ce8` | 30/11 | Aviso de privacidad más visible y partes de la cabeza en el mapa |
| Este cierre | 9/12 | Correcciones de la última prueba, documentación ordenada y artículo |

### Correcciones de este cierre

| Qué pasaba | Qué se cambió | Dónde está |
| --- | --- | --- |
| El texto de los audios no se veía | La IA devuelve también lo que dice cada respuesta grabada; la app lo muestra y lo usa si el campo quedó vacío ([decisión 23](docs/decisiones.md)) | `app/api/ficha/route.js`, `app/page.js` |
| En el teléfono, tocar la cabeza no la marcaba, de frente ni de espalda | Al tocarla se marca y aparece la lista de partes ([decisión 22](docs/decisiones.md)) | `app/cuerpo.js` |
| Las preguntas de embarazo solo salían con ciertos motivos | Por indicación de la decana de Ciencias de la Salud, se hacen a toda mujer de más de 15 años, juntas al final y después de una ventana que explica por qué ([decisión 21](docs/decisiones.md)) | `lib/ficha.js`, `lib/preguntas.js`, `app/aviso-gineco.js` |
| Dos dependencias con fallas de seguridad (DOMPurify y ws) | Actualizadas | `package-lock.json` |
| Repositorio con archivos sueltos en la raíz | README en español con capturas; estados anteriores en `docs/estado/`; artículo en `docs/articulo/` | — |

## Resultados

Detalle en [docs/feedback/resultados-ronda-1.md](docs/feedback/resultados-ronda-1.md). Cifras al 30 de noviembre.

| Indicador | Resultado | Meta del SPEC | ¿Se cumple? |
| --- | --- | --- | --- |
| Personal de enfermería | 2 (IGSS) | 8 | No |
| Médicos | 1 (pediatría, IGSS) | 2 o 3 | A medias |
| Pacientes | 18 (4 nuevos) | 10 en sesiones y 20 con SUS | No: fueron formularios, no sesiones |
| Pacientes de 60 años o más | 0 | 5 | No |
| Recomendación de pacientes (0 a 10) | 7.7 (antes 7.4), NPS +11 (antes 0) | 8 | Cerca |
| Se la mandarían a su médico | 14 de 18 (rango real probable: 55 % a 91 %) | — | — |
| Auditoría de usabilidad | 0 barreras en los 3 perfiles | 0 | Sí |

**Límites:** son pocas respuestas, todas de personas con estudios universitarios o técnicos, y casi todas de la capital. Sirven para encontrar problemas y pistas, no para decir que la app funciona para toda la población.

## Conclusiones y aprendizajes

1. **El problema existe, pero el lugar donde más ayuda no es el que se pensó.** En el IGSS la preconsulta de enfermería es corta y va a un sistema propio, así que el PDF le ahorra de 1 a 2 minutos. Al médico le ahorraría 5 minutos o más.
2. **La privacidad es la condición para usarla.** Es la desconfianza que más se repite en pacientes y la condición que puso el médico. Por eso se agregaron el consentimiento y el aviso en la primera pantalla.
3. **Lo clínico lo decide el personal de salud.** La decisión sobre las preguntas de embarazo cambió dos veces: primero se limitó por comodidad de las usuarias y luego se restableció por criterio médico, con una explicación para ellas. Validar con salud antes de decidir ahorra trabajo.
4. **Conseguir participantes es lo más difícil.** No llegaron personas de 60 años o más ni suficiente personal de enfermería. Para la siguiente etapa hace falta el apoyo de una institución, no solo contactos personales.
5. **Las pruebas automáticas no reemplazan el teléfono real.** Los errores del audio y de la cabeza los encontró una persona usando la app, no las pruebas.

## Siguiente etapa (si se continúa)

| Prioridad | Qué | Por qué |
| --- | --- | --- |
| 1 | Probar el enlace y QR de `/servicio` con 2 o 3 clínicas privadas o médicos independientes | Issue #4: ahí parece estar el valor |
| 2 | Sesiones observadas con personas de 60 años o más, con apoyo de la Facultad de Ciencias de la Salud | El perfil que más falta |
| 3 | Protocolo del estudio para un comité de ética y capa de pago de Gemini | Requisitos para un piloto con pacientes reales |
| 4 | Comparar Gemini con MedGemma 2 (modelo médico abierto de Google) con 20 casos inventados | Datos que no salen a Google; mejor respuesta a la preocupación por la privacidad |

## Pendiente

| Qué | Estado |
| --- | --- |
| Tope de gasto en Google Cloud | Pendiente de configurar en la consola (no se hace desde el código) |
| Cabeceras de seguridad y conteo anónimo de fichas (SPEC 4 y 8) | Pasan a la siguiente etapa |
| Protocolo para el comité de ética (SPEC 11, issue #3) | Pasa a la siguiente etapa |
| Revisión con personal de salud del aviso de alarma, la lista de señales y los números de emergencia | Pendiente |
| Probar en un teléfono real con Gemini la transcripción de los audios | Pendiente: las pruebas usan una IA simulada |
| Los PDF con nombres reales siguen en el historial de git del fork | Ya no están en los archivos; limpiar el historial si el repositorio se hace público |
