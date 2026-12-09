# PreConsulta

**El paciente prepara su ficha médica antes de la cita, por voz o por escrito, y se la envía a su médico en PDF.**

Una IA le hace unas pocas preguntas de seguimiento hasta completar una ficha estándar, como la que llena enfermería en la preconsulta. Proyecto del Laboratorio de Innovación de la Universidad Galileo, Guatemala.

**Probar la app:** https://preconsulta-iota.vercel.app/ · **Estado actual:** [ESTADO-9-12](ESTADO-9-12.md) · **Artículo:** [De un audio a una ficha médica](https://catherinebatres.substack.com/p/de-un-audio-a-una-ficha-medica-lo) · **English:** [README.en.md](README.en.md)

> PreConsulta **no diagnostica ni recomienda tratamientos**: solo ordena lo que dice el paciente. No guarda fichas en ningún servidor. Todas las capturas usan datos inventados.

<p>
  <img src="docs/img/app-01-inicio.png" width="200" alt="Primera pantalla: emergencia o consulta normal, y aviso de privacidad">
  <img src="docs/img/app-03-relato.png" width="200" alt="El paciente cuenta qué le pasa por voz o por escrito">
  <img src="docs/img/app-04-pregunta.png" width="200" alt="Una pregunta de seguimiento a la vez, con botones">
  <img src="docs/img/app-06-ficha.png" width="200" alt="La ficha lista para revisar y enviar">
</p>

## Cómo funciona

1. **Cuéntanos.** El paciente elige si es su primera consulta o un control, dice por qué consulta, toca en un dibujo del cuerpo dónde le molesta y cuenta qué le pasa grabando un audio o escribiendo.
2. **Preguntas.** La IA pregunta, una a la vez, por lo que falta: desde cuándo, qué tan fuerte, alergias, medicamentos, antecedentes. Se responde por voz, por escrito o con botones como **No sé**. Las preguntas se pueden escuchar en voz alta.
3. **Tu ficha.** El resultado es una hoja clínica que el paciente revisa y corrige, y que envía en PDF por WhatsApp o correo.
4. **Control.** Si el paciente quiere, sus antecedentes se guardan en su propio teléfono. En la siguiente consulta la app pregunta directamente cómo evolucionó y cómo le fue con el tratamiento.

## Lo que la hace distinta

| | |
| --- | --- |
| <img src="docs/img/app-07-emergencia.png" width="180" alt="Pantalla de emergencia"> | **Emergencia primero.** Un botón rojo lleva a llamar al 122, 123, 125 o 110 y a abrir el hospital más cercano en Google Maps o Waze. Si el relato describe una señal de alarma, la app pide buscar atención de inmediato. |
| <img src="docs/img/app-02-mapa-cabeza.png" width="180" alt="Mapa del cuerpo con las partes de la cabeza"> | **Menos texto, más toques.** Mapa del cuerpo de frente y de espalda, escalas del 1 al 10 y botones para las respuestas frecuentes. Pensada para adultos mayores: funciona con letra grande en un teléfono pequeño. |
| <img src="docs/img/app-05-aviso-salud-mujer.png" width="180" alt="Aviso antes de las preguntas de salud de la mujer"> | **Preguntas delicadas con respeto.** A mujeres de más de 15 años se les explica por qué se pregunta por embarazo y salud sexual, y siempre pueden responder "Prefiero no decir". |
| <img src="docs/img/app-08-servicio.png" width="180" alt="Generador de enlace y QR para un servicio de salud"> | **Un enlace por servicio.** Una clínica crea en [/servicio](https://preconsulta-iota.vercel.app/servicio) su enlace y un QR para la sala de espera; la ficha le llega a su WhatsApp. Enfermería o un familiar puede llenarla con el paciente. |

## Qué corre dónde

![Qué corre dónde: el teléfono del paciente, el servidor en Vercel y Gemini en Google](docs/img/arquitectura-es.png)

- **En el teléfono:** la grabación, la ficha, el PDF y el historial. El nombre, el contacto y las fotos nunca salen de ahí.
- **En el servidor (Vercel, Next.js):** una sola ruta, `/api/ficha`, que recibe el relato y llama a la IA. No guarda nada.
- **En Google (Gemini):** ordena el relato en la ficha y propone las preguntas, con un esquema JSON fijo. La app decide qué preguntas llegan al paciente.

## Correrla en tu computadora

Necesitas [Node.js](https://nodejs.org) 20.9 o superior y una llave de la API de Gemini de [Google AI Studio](https://aistudio.google.com).

```bash
git clone https://github.com/innovationlabug/preconsulta.git
cd preconsulta
npm install
echo GEMINI_API_KEY=tu_llave> .env.local
npm run dev
```

Abre http://localhost:3000. Para probar:

```bash
npm test            # 47 pruebas unitarias, sin navegador ni llave
npm run test:e2e    # 30 pruebas de punta a punta, con una IA simulada
```

## Cómo está organizado el repositorio

```
app/                 pantallas (page.js), ruta de la IA (api/ficha), emergencia, servicio
lib/                 reglas de la ficha, preguntas, PDF, enlace del servicio, emergencia
tests/               pruebas unitarias, de punta a punta, IA simulada y auditoría de usabilidad
docs/                documentación técnica, decisiones, feedback, estados anteriores y artículo
SPEC.md              plan de la etapa 3
ESTADO-9-12.md       estado de cierre más reciente
```

## Documentación

| Documento | Qué contiene |
| --- | --- |
| [Estado de cierre](ESTADO-9-12.md) | Qué se hizo, resultados, aprendizajes y qué sigue |
| [SPEC de la etapa 3](SPEC.md) | Objetivos, cambios planeados y su estado |
| [Decisiones](docs/decisiones.md) | Qué se decidió y por qué, la más reciente primero |
| [Arquitectura](docs/arquitectura.md) | Qué corre dónde y el viaje de un audio |
| [API](docs/api.md) | La ruta `/api/ficha` y la llamada a Gemini |
| [Pruebas](docs/pruebas.md) y [auditoría](docs/auditoria.md) | Qué cubren las pruebas y la auditoría de usabilidad |
| [Feedback](docs/feedback/README.md) | Formularios, guías de sesión y resultados con pacientes, enfermería y médicos |
| [Hipótesis](docs/hipotesis.md) | Hipótesis para Guatemala y cómo medirlas |
| [Publicar y recrear](docs/recrear.md) | Cómo publicarla en Vercel o recrearla desde cero |
| [Estados anteriores](docs/estado/) y [artículo](docs/articulo/articulo.md) | Historia del proyecto |

## Estado

Etapa 3 cerrada el 9 de diciembre de 2026. La han evaluado 18 pacientes, 2 personas de enfermería y 1 médico. Antes de usarla con pacientes reales falta un tope de gasto en la IA, la capa de pago de Gemini y la aprobación de un comité de ética. Detalle en [ESTADO-9-12](ESTADO-9-12.md).

**Autora:** Catherine Batres, Laboratorio de Innovación, Universidad Galileo.
