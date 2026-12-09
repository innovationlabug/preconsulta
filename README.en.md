# PreConsulta

**Patients prepare their medical intake form before the appointment, by voice or text, and send it to their doctor as a PDF.**

An AI asks a few follow-up questions until a standard intake form is complete, like the one a nurse fills in before the consultation. A project of the Innovation Lab at Universidad Galileo, Guatemala. The app and most documentation are in Spanish.

**Try it:** https://preconsulta-iota.vercel.app/ · **Latest status (Spanish):** [ESTADO-9-12](ESTADO-9-12.md) · **Español:** [README.md](README.md)

> PreConsulta **does not diagnose or recommend treatment**: it only organizes what the patient says. It stores no forms on any server. All screenshots use made-up data.

<p>
  <img src="docs/img/app-01-inicio.png" width="200" alt="Home: emergency or regular visit, and privacy notice">
  <img src="docs/img/app-03-relato.png" width="200" alt="The patient tells what happens by voice or text">
  <img src="docs/img/app-04-pregunta.png" width="200" alt="One follow-up question at a time">
  <img src="docs/img/app-06-ficha.png" width="200" alt="The finished form, ready to review and send">
</p>

## How it works

1. **Tell us.** The patient picks a first visit or a follow-up, taps where it hurts on a body map, and records or types what is happening.
2. **Questions.** The AI asks, one at a time, for what is missing (onset, intensity, allergies, medication, history). Answers can be spoken, typed or tapped.
3. **Your form.** A clinical sheet the patient reviews and shares as a PDF by WhatsApp or email.
4. **Follow-up.** If the patient agrees, their history is saved on their own phone, so the next visit asks how they are doing.

Also: an emergency screen (ambulance numbers and the nearest hospital in Google Maps or Waze), large-text accessibility for older adults, an explained set of women's health questions with "Prefer not to say", and a link and QR per clinic at [/servicio](https://preconsulta-iota.vercel.app/servicio).

![What runs where: the patient's phone, the server on Vercel and Gemini at Google](docs/img/architecture-en.png)

## Run it locally

You need [Node.js](https://nodejs.org) 20.9+ and a Gemini API key from [Google AI Studio](https://aistudio.google.com).

```bash
git clone https://github.com/innovationlabug/preconsulta.git
cd preconsulta
npm install
echo GEMINI_API_KEY=your_key> .env.local
npm run dev
```

Open http://localhost:3000. Tests: `npm test` (47 unit tests) and `npm run test:e2e` (30 end-to-end tests against a simulated AI).

## Documentation (Spanish)

[Decisions](docs/decisiones.md) · [Architecture](docs/arquitectura.md) · [API](docs/api.md) · [Tests](docs/pruebas.md) · [Usability audit](docs/auditoria.md) · [Feedback](docs/feedback/README.md) · [Stage 3 plan](SPEC.md) · [Deploy and rebuild](docs/recrear.md)

**Author:** Catherine Batres, Innovation Lab, Universidad Galileo.
