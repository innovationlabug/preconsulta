# De un audio a una ficha médica: lo que aprendí construyendo PreConsulta

*Catherine Batres · Laboratorio de Innovación, Universidad Galileo · diciembre de 2026*

Llegas a la consulta, tienes pocos minutos y se te olvida decir desde cuándo empezó el dolor, qué medicamento tomas o a qué eres alérgica. A 10 de cada 14 personas que respondieron mi primer formulario les pasa al menos a veces.

**PreConsulta** es una app web para eso: cuentas con tu voz o por escrito qué te pasa, una IA te hace unas pocas preguntas de seguimiento y al final tienes una ficha médica ordenada, en PDF, lista para enviarle a tu médico. No diagnostica: solo ordena lo que dices.

Este artículo cuenta cómo la construí en nueve semanas, qué dijeron pacientes, enfermeras y médicos, y lo que aprendí en el camino. Era mi primera vez usando git, Next.js y Vercel.

![Cómo se usa PreConsulta: la primera pantalla, el relato, una pregunta y la ficha lista](imagenes/01-como-se-usa.png)

## Por qué vale la pena

En Guatemala hay cerca de 1.3 médicos por cada 1,000 habitantes (Banco Mundial, 2020), y el 91 % de las líneas telefónicas son celulares (SIT, 2022). Una herramienta que funcione desde el teléfono, que acepte voz y que no guarde datos en servidores tiene sentido aquí.

La idea no es nueva, y eso me ayudó. Un estudio en atención primaria (Hornberger y otros, 1997) encontró que los cuestionarios antes de la consulta hacían que el paciente contara más, pero alargaban la visita un 34 %. Por eso la meta de PreConsulta no es solo "ahorrar tiempo", sino **más información sin alargar la consulta**. Eso obliga a que la ficha se lea en segundos.

## Cómo se construyó

- **Semana 1: publicar desde el primer día.** Empecé con Streamlit, pero cambié a Next.js en Vercel al segundo día: la app tenía que abrirse al instante desde un teléfono. Casi todos los errores de esa semana fueron de configuración, no de código, y tenían el mismo origen: lo que existe en mi computadora no existe en internet hasta que lo subo, y la llave de la IA se configura en cada lugar por separado.
- **Semanas 2 y 3: escuchar.** Mandé el enlace por WhatsApp a pacientes y médicos, con datos inventados, y me respondieron con audios. Un médico me compartió el formulario en papel de su consultorio, y me enseñó más sobre el orden de la ficha que cualquier ejemplo en internet.
- **Semana 4: una ficha completa que no cansa.** Cada mejora agregaba preguntas. La solución fue cambiar cómo se responde: un mapa del cuerpo para tocar dónde duele, una escala del 1 al 10, botones para lo frecuente y una pantalla a la vez.
- **Semanas 5 a 9: enfermería y personas mayores.** El proyecto pasó al repositorio del Laboratorio de Innovación. Mi jefe me pidió preguntarle a enfermería, que es quien hace la preconsulta, y probar la app con quienes más la necesitan.

## Lo que dijeron las personas

Respondieron 18 pacientes, 2 enfermeras y 1 médico.

| | Resultado |
| --- | --- |
| Pacientes que le mandarían la ficha a su médico | 14 de 18 |
| Recomendación de los pacientes (0 a 10) | 7.7 (empezó en 7.4) |
| Lo que más les ayudó | El mapa del cuerpo (12) y grabar con la voz (10) |
| Lo que más los hace desconfiar | No saber quién ve sus datos |
| Minutos que ahorraría en la preconsulta de enfermería | 1 a 2 |
| Minutos que ahorraría en la consulta médica | 5 o más |

Tres cosas me sorprendieron.

**La desconfianza no es la IA, son los datos.** Por eso la primera pantalla ahora dice en grande que la app no es un médico, que la ficha solo la ve quien tú elijas y que tu nombre nunca sale del teléfono. Antes de enviar algo a la IA, se pide permiso.

**El valor no estaba donde lo busqué.** En el IGSS, la preconsulta de enfermería dura menos de 5 minutos y se registra en un sistema propio. El médico, en cambio, me dijo que más de la mitad de su consulta se va en preguntar. Todo indica que PreConsulta ayuda más en la consulta médica, sobre todo en clínicas privadas y con médicos que ya coordinan citas por WhatsApp. Para ellos hice un enlace y un QR por servicio: la ficha les llega directo a su WhatsApp.

**Lo urgente va primero.** Me pidieron que, antes de llenar nada, se pudiera elegir entre una emergencia y una consulta normal. Ahora un botón rojo lleva a llamar al 122, 123 o 125 y a abrir el hospital más cercano en Google Maps o Waze. Una ficha no debe retrasar a quien necesita una ambulancia.

![Pantalla de emergencia con números de ambulancia y el hospital más cercano](imagenes/09-emergencia.png)

## Decir que no también es diseño

No todo lo que pidieron entró, y esas decisiones me enseñaron tanto como las otras.

**Fotos de lesiones: se agregaron y se quitaron el mismo día.** La app no puede controlar qué foto sube alguien, y un PDF se reenvía por WhatsApp con mucha facilidad. Las fotos de la caja del medicamento sí se quedaron.

**Las preguntas de embarazo cambiaron dos veces.** En una prueba me pareció invasivo que la app preguntara la última menstruación por un malestar que no tenía relación, así que las limité a ciertos motivos. Luego la decana de Ciencias de la Salud me explicó que son necesarias: un embarazo cambia qué medicamentos y estudios puede indicar el médico. La solución fue hacerlas a toda mujer de más de 15 años, pero con una ventana que explica por qué y la opción de no responder. Lo clínico lo decide el personal de salud; el diseño decide cómo preguntarlo con respeto.

## Cómo funciona por dentro

La pregunta que más me ayudó a entender una app web fue: ¿en qué computadora corre cada parte?

![Qué corre dónde: el teléfono, el servidor en Vercel y Gemini en Google](imagenes/02-arquitectura.png)

- **En el teléfono** se graba el audio, se arma el PDF y se guarda el historial. El nombre y el contacto nunca salen de ahí.
- **En el servidor** vive la llave de la IA. Todo lo que corre en el navegador lo puede ver cualquiera, así que la llave nunca va ahí.
- **En Google**, Gemini escucha el audio y ordena la ficha.

La idea más útil del proyecto fue pedirle a la IA **una forma, no un texto**. En vez de "resume esto", le describo la respuesta exacta: un objeto con estos campos. Así la ficha siempre trae las mismas secciones, en el mismo orden, y la app puede decidir qué preguntas llegan al paciente.

## Lo que me llevo

- **Mostrarla antes de lo que crees.** Una persona que no conoce la app encuentra en dos minutos lo que yo no veía.
- **Buscar a quien recibe el resultado.** Los pacientes me dijeron si era fácil; enfermería y los médicos, si servía.
- **Probar en el teléfono real.** Los últimos dos errores, la cabeza que no se marcaba en el mapa y el texto del audio que no aparecía, no los encontró ninguna prueba automática. Los encontró una persona usando la app.
- **Escribir cada decisión con su porqué.** El repositorio tiene 23 decisiones. Cuando alguien pregunta "¿por qué no hay fotos de heridas?", la respuesta ya está escrita.
- **La privacidad se decide desde el diseño.** Fue más fácil decidir desde el principio qué nunca sale del teléfono que agregarlo después.

## Qué sigue

La etapa cerró el 9 de diciembre con la app lista para pruebas con personal de salud. Para usarla con pacientes reales faltan un tope de gasto en la IA, la versión de pago de Gemini (que no usa los datos para mejorar sus productos) y la aprobación de un comité de ética.

Lo siguiente es probar el enlace y el QR con dos o tres clínicas privadas, y hacer sesiones con personas de 60 años o más, el grupo que más podría beneficiarse de la voz y del que todavía no tengo respuestas.

Puedes probar la app en [preconsulta-iota.vercel.app](https://preconsulta-iota.vercel.app/) y ver el código y todas las decisiones en [GitHub](https://github.com/innovationlabug/preconsulta).

## Fuentes

- Banco Mundial. Médicos (por cada 1,000 personas), Guatemala. Dato de 2020.
- Superintendencia de Telecomunicaciones de Guatemala, boletín del primer semestre de 2022, citado en Prensa Libre, 21 de octubre de 2022.
- Hornberger J, Thom D, MaCurdy T. Effects of a self-administered previsit questionnaire to enhance awareness of patients' concerns in primary care. *Journal of General Internal Medicine*, 1997;12(10):597–606.
- Google. Gemini API Additional Terms of Service, secciones "Unpaid Services" y "Paid Services".
- Resultados completos del feedback y decisiones del proyecto en el repositorio de PreConsulta.
