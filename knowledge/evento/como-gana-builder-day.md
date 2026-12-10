# 01 · Qué gana: hackathons de Supabase y votaciones del público

Frente 1 de la investigación de "llamativos". Fecha: 7-dic-2026. Objetivo: entender qué significa "llamativo" **en la práctica**, mirando lo que ha ganado en los hackathons de Supabase (jurado del equipo de Supabase, el mismo que elige los ganadores globales del Builder Day) y en premios por voto del público o hackathons cortos.

Abreviaturas de la columna Supabase: **n/e** = el post de ganadores no lo especifica.

---

## 0. Cómo funciona el Builder Day (lo que cambia todo)

Fuente: [supabase.com/builderday](https://supabase.com/builderday).

- 90 minutos, repo nuevo creado ese día, **público**, con commits durante la sesión ("push as you go"), y **link a la app en vivo** (por ejemplo Vercel).
- **Se vota desde el minuto 1.** Los votos están ocultos hasta el minuto 60; desde ahí el ranking es visible y en vivo hasta el minuto 90.
- Los **3 con más votos hacen demo en el escenario** y **un jurado elige al ganador de la ciudad** (no lo decide solo el voto).
- Los 42 finalistas (3 × 14 ciudades) pasan a la final global; **el equipo de Supabase** elige 1.º, 2.º y 3.º al cierre de la Launch Week. No hay rúbrica publicada.
- Santiago: 18:00 a 22:00, 52 inscritos al momento de revisar. Londres anuncia una variante de "un proyecto nuevo en una hora" ([createwith](https://createwith.com/event/london-supabase-launch-week-hackathon-dec-2026)).

Implicancia: hay **tres filtros distintos** (el público vota una tarjeta y un link, el jurado local ve una demo en vivo, el equipo de Supabase revisa repo y app), y lo llamativo tiene que pasar los tres.

No hay ediciones anteriores del Builder Day. Es el primer formato de Supabase con voto del público. Lo más parecido que encontré son la [Vibe Coding Colosseum](https://www.eventbrite.com/e/vibe-coding-colosseum-drop-2-tickets-1985242318215) (90 min de show, 45 de construcción, vota la audiencia, sin ganadores publicados), la [Vibe Code Cup](https://vibe-code-cup.pages.dev/) (90 min, sin voto del público), el [hackathon más corto de Utah](https://makingproducts.substack.com/p/i-competed-in-utahs-shortest-hackathon) (2 h) y el [hackathon de Cursor en Ho Chi Minh](https://nvbinh.substack.com/p/cursor-hackathon-a-reflection) (4 h, demo de 2 min).

---

## 1. Tabla de proyectos ganadores (38)

### 1a. Hackathons de Supabase (Launch Weeks 5 a 15 y OSS)

Criterios oficiales de LW15 ([fuente](https://supabase.com/blog/lw15-hackathon)): creatividad, que funcione de forma fluida, atractivo visual, impresión técnica, uso de funciones de Supabase y "FUN! 😃". Las categorías son estables desde LW5: mejor proyecto general, mejor uso de IA, más divertido / mejor easter egg, más impresionante técnicamente y más atractivo visualmente.

| # | Evento · categoría | Proyecto | Gancho (problema o diversión) | Supabase | Por qué ganó (inferencia) |
|---|---|---|---|---|---|
| 1 | [LW12](https://supabase.com/blog/lw12-hackathon-winners) · Mejor general | [Whisker Jam](https://github.com/c-o-l-i-n/whisker-jam) | Banda de rock de gatos: el anfitrión la muestra en la TV y los demás entran con su celular escaneando un QR | Realtime | Party game al estilo Jackbox: toda la sala participa y los celulares hacen de control. Es el gancho más directo para votar en sala |
| 2 | [LW13](https://supabase.com/blog/lw13-hackathon-winners) · Mejor general | [Brainrot GPT](https://github.com/tfrank11/brainrot-gpt-web) | Subes un PDF y sale un video corto con fondo de Subway Surfers o Minecraft | En el stack (n/e) | Meme generacional ("brainrot") aplicado a un dolor real (estudiar). Se entiende en 3 segundos y da risa |
| 3 | LW13 · 2.º general | [SupaSketch](https://github.com/swymbnsl/supasketch) | Desafío de dibujo multijugador con amigos, juzgado por IA | Supabase (n/e) | Multijugador, IA de juez y un resultado visual |
| 4 | LW13 · Más divertido | [Gaze into the Abyss](https://github.com/laznic/gaze-into-the-abyss) | Salas donde ves los ojos de los demás siguiendo tu mirada y parpadeando en tiempo real | Realtime channels | Lo raro y sensorial: el cuerpo es el input. Es del autor que más veces ha ganado |
| 5 | LW13 · Mejor IA | [Stravation](https://github.com/aaronByrne1/Stravation) | App para correr con motivación de IA y pulso en vivo por Bluetooth | n/e | Hardware y cuerpo en vivo, con IA aplicada a algo físico |
| 6 | LW13 · 2.º IA | [Kontra](https://github.com/Tammilore/ai-contract-analyzer) | Marca cláusulas riesgosas o abusivas en contratos | n/e | Dolor cotidiano y temido (firmar sin entender) |
| 7 | LW13 · Más visual | [Munchwise](https://github.com/asrvd/munchwise) | Registro de calorías escribiendo en lenguaje natural | n/e | Dolor diario (contar calorías es tedioso) resuelto con un gesto y bien diseñado |
| 8 | LW13 · Mejor bolt.new | [Screensaver](https://github.com/anishsrinivasan/screensaver) | Protector de pantalla con videos ambientales de alta calidad | "Powered by Supabase" | Puro atractivo visual |
| 9 | [LW15](https://supabase.com/blog/lw15-hackathon-winners) · Mejor general | [Figma AI Tickets](https://github.com/vickywane/figma-ai-tickets) | Plugin de Figma: seleccionas frames y genera historias de usuario | Supabase (n/e) | Dolor del oficio (escribir tickets) dentro de una herramienta que todos usan |
| 10 | LW15 · 2.º general | [Cozy Keys](https://github.com/sultson/cozy-keys) | Tocar, aprender y grabar piano en el navegador | n/e | Música e interacción inmediata, con algo cálido |
| 11 | LW15 · Mejor IA | [Aryn](https://github.com/adlai88/airena) | Convierte colecciones de Are.na en lienzos espaciales agrupados por IA | **pgvector + Edge Functions** | Uso visible y elegante de embeddings: es lo que el equipo quiere mostrar |
| 12 | LW15 · 2.º IA | [SommIA](https://github.com/SommIAapp/mvp) | Le sacas una foto a tu plato o a la carta de vinos y te sugiere un vino | n/e | Situación social cotidiana (pedir vino sin saber), resuelta con la cámara |
| 13 | LW15 · Más divertido | [SupaClicker](https://github.com/Steellgold/supa-clicker) | Juego incremental de clics con mejoras y ranking mundial | Auth, Postgres, Storage | Bucle adictivo y competencia visible |
| 14 | LW15 · 2.º divertido | [LLM Breakout](https://github.com/akshaykripalani/supahack-lw15) | Breakout donde los ladrillos salen de un prompt | n/e | Nostalgia arcade con un giro de IA, y el público puede proponer el prompt |
| 15 | LW15 · Más técnico | [Thrink](https://github.com/benjamin-anenu/T.h.r.i.n.k-Supabase-Hackaton-) | Plataforma de gestión de proyectos con IA de punta a punta | Supabase (n/e) | Alcance amplio y bien cerrado |
| 16 | LW15 · 2.º técnico | [Save Now Earn Later](https://github.com/rrh1441/savenow) | "Si hubieras invertido tus compras chicas en el S&P 500…" | n/e | Espejo financiero: te muestra plata que "perdiste". Duele y se comparte |
| 17 | LW15 · Más visual | [SupaLearn](https://github.com/imprakashraghu/supalearn) | Juego para aprender la tabla periódica y reacciones químicas | Supabase (n/e) | Nostalgia escolar convertida en juego bonito |
| 18 | LW15 · 2.º visual | [NTB Sticker Supafinding](https://github.com/Fur1uss/NTB-STICKERS-SUPAFINDING) | Buscar stickers escondidos en un mural, al estilo Pictureka; el ganador sube su propio sticker | **Auth anónima, Storage, Realtime, Edge Functions** (+PostGIS) | Juego de infancia, ranking en vivo y contenido que crea la gente. Muestra muchas piezas de Supabase. Por los usuarios (p. ej. "CazuelaDePollo"), posible equipo chileno (no verificado) |
| 19 | LW12 · Mejor IA | [SupExplain](https://github.com/rbkayz/supexplain) | Explica con IA los planes de consulta de Postgres | Postgres | Le habla directo al ADN de Supabase |
| 20 | LW12 · Más divertido | [Minecraft Laser Game](https://github.com/Steellgold/minecraft-lw12) | Servidor de Minecraft con un sitio de estadísticas en tiempo real | Realtime (sitio de stats) | Cultura gamer y datos en vivo |
| 21 | LW12 · 2.º divertido | [Orora](https://github.com/alex-streza/rora) | Auroras boreales con estadísticas en tiempo real y mapa | Realtime (n/e) | Datos vivos del mundo en algo hermoso |
| 22 | [OSS](https://supabase.com/blog/supabase-oss-hackathon-winners) · Mejor general | [vdbs](https://github.com/xavimondev/vdbs) | Fotografías un diagrama de base de datos y sale el esquema SQL listo para Supabase | Para Supabase | "Magia" de visión: el dibujo se convierte en código. Le habla al equipo |
| 23 | OSS · Más divertido | [NamePLAT](https://github.com/Git-Prakhar/npat-game) | "Nombre, lugar, animal, cosa" rápido con imágenes | n/e | Juego de infancia universal (en Chile, el "Basta") |
| 24 | OSS · Más visual | [SupaWriter](https://github.com/phibersoft/supawriter.git) | Juego de mecanografía con ranking | n/e | Competencia simple y medible |
| 25 | OSS · Mejor IA | [ClosetAi](https://github.com/ineffablesam/closet-ai) | Subes tu ropa y la IA te cambia prendas | n/e | Antes y después personal |
| 26 | [LW X](https://supabase.com/blog/launch-week-x-hackathon-winners) · 2.º divertido | [Wordbuzz](https://github.com/arbizen/wordbuzz) | Juego de palabras online para 2 personas | **Realtime** | Duelo en vivo |
| 27 | LW X · Más visual | [Mirror of Loss](https://github.com/laznic/mirror-of-loss) | Experiencia WebGL fan de Baldur's Gate 3, con arte y música generados por IA | n/e | Fandom y artesanía visual |
| 28 | [LW8](https://supabase.com/blog/launch-week-8-hackathon-winners) · Mejor general | [WITAS](https://github.com/alex-streza/witas) | "Wait, is that a sticker?": genera stickers con Midjourney | n/e | Output visual, coleccionable y compartible |
| 29 | LW8 · 2.º general | [Stumble](https://github.com/devkrafts/Stumble-more-like-bumble) | Dos personas deslizan lugares o planes hasta coincidir | n/e | Dolor universal ("¿dónde comemos?") resuelto con una mecánica de Tinder |
| 30 | LW8 · Más divertido | [Supafactor](https://github.com/danryland/supafactor) | Evalúa entradas de hackathon al estilo Rick and Morty y programas de talentos | n/e | Meta-humor sobre el propio evento y sus jueces |
| 31 | LW8 · 2.º IA | [AI COLOR](https://github.com/EyuCoder/aicolor) | Colorea fotos antiguas en blanco y negro | n/e | Nostalgia familiar y antes/después |
| 32 | [LW7](https://supabase.com/blog/launch-week-7-hackathon-winners) · Más visual | [Generation: Hotdog](https://github.com/laznic/generation-hotdog) | Con 5 emojis genera un hot dog | n/e | Absurdo, input mínimo y output visual |
| 33 | LW7 · 2.º visual | [Tune Twisters](https://github.com/JohnPhamous/tune-twisters) | Suena una canción al revés y hay que adivinarla | n/e | Juego de sala con música conocida |
| 34 | [LW6](https://supabase.com/blog/launch-week-6-hackathon-winners) · Mejor Flutter | [supaquiz](https://github.com/yallurium/supaquiz) | Trivia multijugador en tiempo real (crear o unirse a una partida) | Realtime (n/e) | Kahoot propio |
| 35 | [LW5](https://supabase.com/blog/launch-week-5-hackathon-winners) · Más divertido | [That Hot Dog Game](https://github.com/laznic/hotdogs) | Concurso de comer hot dogs que detecta con la cámara cuándo comes | n/e | Cuerpo como input y humor físico |
| 36 | LW5 · Más visual | [Hop](https://github.com/taishikato/hop) | Bolsa de trabajo estilo Tinder | n/e | Dolor real (buscar pega) con una mecánica conocida |

### 1b. Voto del público, hackathons cortos y proyectos de fin de semana

| # | Evento · premio | Proyecto | Gancho | Supabase | Por qué ganó (inferencia) |
|---|---|---|---|---|---|
| 37 | [Gemini API Dev Competition 2024](https://developers.googleblog.com/en/announcing-the-winners-of-the-gemini-api-developer-competition/) · **People's Choice** (voto público, [página de voto](https://ai.google.dev/competition/vote)) | Vite Vere | Guía paso a paso a personas con discapacidad cognitiva en tareas diarias | — | Historia humana y emotiva. En un voto online, la emoción le gana a la técnica |
| 38 | Gemini API Dev Competition · Más creativo | Outdraw AI | Dibujar algo que un humano reconoce pero la IA no | — | Humano contra IA: se entiende sin explicación |
| 39 | [ElevenLabs Worldwide Hackathon](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon) · Ganador global | GibberLink | Dos agentes de IA en una llamada se dan cuenta de que ambos son IA y cambian a un protocolo de sonido | — | Momento "¿qué acabo de ver?": se viralizó antes de ganar |
| 40 | [Cursor Hackathon HCMC](https://nvbinh.substack.com/p/cursor-hackathon-a-reflection) (4 h, demo de 2 min) · 1.º | Hoggle (Hogwarts for Muggles) | Lanzas hechizos de Harry Potter con la mano y la voz; la IA corrige la pronunciación | — | Nostalgia, cuerpo como input y efecto visual. El autor **dejó un primer intento que falla a propósito** para darle drama a la demo |
| 41 | [Hackathon más corto de Utah](https://makingproducts.substack.com/p/i-competed-in-utahs-shortest-hackathon) (2 h) · 1.º y premio "Live demo" | App de pasos estilo Pokémon Go / 20 Preguntas colaborativo | Misiones de IA al llegar a metas de pasos / juego con pantallas de anfitrión y participantes | — (el autor dejó Bolt y Lovable por problemas para integrar Supabase) | Juego y demo en vivo que funciona |
| 42 | [Hackathon interno de Relativity](https://relativity.com/blog/how-to-judge-a-hackathon-4-criteria-to-picking-a-winner/) · voto popular | Hotlighting | Contexto de personas y términos directo en el visor de documentos (los equipos imprimían hojas de referencia) | — | **El público eligió el dolor diario visible; el jurado eligió la infraestructura** |
| 43 | [MHacks 2026](https://dev.to/mayozoz/doodleffa-4f1p) · Best Use of ElevenLabs | Doodle FFA | Dibujas tu arma en el celular (después de escanear un QR) y peleas en la pantalla grande; comentarista con IA | — (SpacetimeDB) | Los asistentes querían jugar, pero **no había red en el sótano** y no todos pudieron entrar |
| 44 | [Wordware](https://blog.wordware.ai/twitter-roast-ai-with-llm-orchestration) (lanzamiento viral) | Twitter Personality Roast | La IA analiza tu perfil y te "funa" | — | Espejo y humor: 7,3 M usuarios y más de USD 100k (cifras de la propia empresa) |
| 45 | [restorePhotos (Nutlope)](https://nutlope.substack.com/p/50k-users-in-10-days-building-a-viral) | restorePhotos | Restaura fotos antiguas | — | Nostalgia y antes/después: 50k usuarios en 9 días con una sola función |
| 46 | [fly.pieter.com](https://levels.io/full-multiplayer-python-websockets-game-ai) | Simulador de vuelo MMO | Multijugador en el navegador, hecho con IA en horas | — | Multijugador en vivo y espectáculo: USD 1 M de ARR en 17 días según el autor, con ventas dentro del juego y anuncios ([estado actual disputado](https://dev.to/promptway/he-built-a-flight-simulator-in-three-hours-and-hit-1m-a-year-in-17-days-then-it-went-to-zero-1b1l)) |
| 47 | [ChatGPTPrank (Dawn)](https://www.producthunt.com/stories/building-tiny-viral-apps) | ChatGPTPrank | "Let me Google that for you", pero con IA | — | Hecho en menos de 2 h. Un 60 % de los bromeados creó su propia broma: bucle viral |
| 48 | [Hackathon de 1 hora (Product Hunt)](https://www.producthunt.com/p/general/i-hosted-a-hackathon-where-folks-had-to-build-a-product-in-under-an-hour-here-are-my-top-5) · favoritos de comentarios | DocuClarity / GapFinder | Explica cláusulas legales y marca alertas / te dice qué te falta saber | — | Dolor universal. El organizador dijo que **pagaría** por DocuClarity |

(Son 48 filas en total. Las 36 de Supabase forman el núcleo que sirve para contar patrones.)

---

## 2. Patrones de lo llamativo

1. **La sala juega desde su celular.** Pantalla grande y QR; cada celular es un control. Ejemplos: Whisker Jam (mejor general en LW12), supaquiz, Doodle FFA y el 20 Preguntas de Utah, que se llevó el premio de demo en vivo. Es el patrón que mejor convierte asistentes en votantes, porque quien jugó vota. Riesgo: la red (Doodle FFA la perdió).
2. **Transformación absurda de un input propio.** Algo tuyo entra y sale convertido en otra cosa: PDF → video brainrot, 5 emojis → hot dog, prompt → ladrillos, foto → sticker. Ejemplos: Brainrot GPT, Generation: Hotdog, LLM Breakout, WITAS.
3. **Antes/después visual.** La comparación se entiende sin explicar nada. Ejemplos: AI COLOR, restorePhotos, ClosetAi, smart-style.
4. **Espejo: "la IA te dice algo de ti".** Roast, cuánto perdiste o cómo sonaste. Ejemplos: Twitter Roast de Wordware (7,3 M usuarios), Save Now Earn Later. Da emoción personal y ganas de compartirlo.
5. **Nostalgia y cultura pop compartida.** Subway Surfers, Minecraft, Harry Potter, Baldur's Gate, Rick and Morty, Pictureka, "nombre, lugar, animal, cosa", la tabla periódica, canciones conocidas. Ejemplos: Brainrot GPT, Hoggle, NTB Sticker, NamePLAT, Tune Twisters, SupaLearn.
6. **El cuerpo como input.** Cara, ojos, manos, voz, pulso o música. Ejemplos: That Hot Dog Game, Gaze into the Abyss, Hoggle, Stravation, Cozy Keys. Se ve "físico" en el escenario.
7. **Dolor cotidiano resuelto en un gesto.** Contar calorías, entender un contrato, decidir dónde comer, buscar pega, elegir vino. Ejemplos: Munchwise, Kontra, Stumble, Hop, SommIA, DocuClarity, Hotlighting (que ganó el voto popular contra el favorito del jurado).
8. **Competencia visible: ranking en vivo.** Ejemplos: SupaClicker, SupaWriter, NTB Sticker, el sitio de estadísticas del servidor de Minecraft. Funciona aún mejor si la sala aparece en el ranking.
9. **Meta-humor sobre el evento o la audiencia.** Ejemplos: Supafactor (juzgar entradas de hackathon), Supapaused (tus proyectos pausados de Supabase), ChatGPTPrank. Al jurado le gusta reírse de sí mismo.
10. **Momento "¿qué acabo de ver?".** Una sola escena técnica que se entiende sin contexto. Ejemplos: GibberLink, Outdraw AI, vdbs (un dibujo que se convierte en esquema SQL).
11. **Datos vivos del mundo en algo bonito.** Ejemplos: Orora (auroras), RepoWatch, el Minecraft con estadísticas en tiempo real.
12. **Impacto humano emotivo.** Ejemplos: Vite Vere (People's Choice de Gemini) y Gaze Link. Pesa en votos online o diferidos. En una sala de 90 minutos tiene menos fuerza que el humor, pero sirve como desempate ante el jurado.

---

## 3. Qué premia Supabase

- **Lo divertido es una categoría formal.** "Más divertido / mejor easter egg" existe desde LW5, y "FUN! 😃" figura literal en los criterios. El jurado no penaliza lo absurdo; lo busca.
- **Criterios declarados (LW15):** creatividad, que funcione fluido, atractivo visual, impresión técnica, uso de funciones de Supabase y diversión. El video pedía nombre, demo y **cómo se usa Supabase**, y su calidad de producción no se evalúa ([fuente](https://supabase.com/blog/lw15-hackathon)). Nunca aparece "mercado" ni "modelo de negocio" como criterio.
- **El gusto cambió.** Entre LW5 y LW12, 26 de 71 premios fueron herramientas para desarrolladores de Supabase (CLI, caché, sync de Stripe, fork de proyectos). En LW13 y LW15 fue 1 de 20 (Figma AI Tickets). Lo reciente premia experiencias de consumo, juegos y transformaciones visuales con IA.
- **Premian la constancia artesanal y lo raro.** laznic ganó 6 veces (hot dogs con cámara, hot dog con emojis, Doors of Abyss, Mirror of Loss, Echoes of Creation, ojos en tiempo real), siempre con experiencias visuales extrañas y cuidadas. Steellgold ganó 3 veces, con juegos o comunidad gamer.
- **Realtime es la función que más se ve en los ganadores** (Whisker Jam, Gaze, Wordbuzz, supaquiz, RepoWatch, NTB, Minecraft y Orora). Después vienen pgvector con Edge Functions (Aryn, Mejor IA en LW15) y Auth anónima con Storage (NTB). Un uso de Supabase que se nota en pantalla (cursores, votos o jugadores que aparecen en vivo) es más fácil de reconocer para el jurado que un CRUD.
- **Foco de producto 2026** ([Supabase Select 2026](https://supabase.com/blog/supabase-select-2026-recap)): agentes que operan proyectos, apps con servidor MCP propio y RLS, esquemas declarativos y Compute para agentes. Es inferencia, pero un proyecto que muestre algo de esto podría sumar ante el jurado global.
- **Exigencias del Builder Day:** repo nuevo y público, commits durante la sesión, app en vivo y enviar antes del minuto 90. El jurado global puede revisar el historial de commits.

---

## 4. Errores que pierden votos

1. **Publicar el link tarde.** Se vota desde el minuto 1 y el ranking se ve desde el minuto 60. Un proyecto sin URL viva temprano pierde visibilidad (inferencia del formato).
2. **Tarjeta genérica.** El público vota primero un nombre, una línea y un link. Nombres como "Gig map" o "Dispatch" (ejemplos de la propia página) no dicen qué emoción vas a sentir. Lo que funciona es una identidad de una línea fácil de recordar ([juez, dev.to](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l)).
3. **Abrir con mercado, historia personal o contexto largo** antes de mostrar el producto. Los primeros 30 segundos fijan el puntaje (misma fuente).
4. **Depender de la red de la sala.** Doodle FFA perdió jugadores por falta de red ([fuente](https://dev.to/mayozoz/doodleffa-4f1p)). Lleva un respaldo grabado o capturas y prueba con datos móviles.
5. **Una plataforma ambiciosa a medio terminar,** o muchas funciones sin un propósito central. Un MVP pulido le gana a un proyecto sobredimensionado.
6. **Pura fachada.** Un proyecto hecho con Lovable que "se veía increíble al principio pero se desinfló al final" ([comentario en PH](https://www.producthunt.com/p/general/i-hosted-a-hackathon-where-folks-had-to-build-a-product-in-under-an-hour-here-are-my-top-5)). Una interfaz recargada sin backend real resta puntos.
7. **Esconder Supabase.** Si no se ve qué hace Supabase, el jurado global no lo puede premiar.
8. **Pedir registro o instalación antes de dar valor.** Al votante de sala le das 10 segundos. NTB usó Auth anónima.
9. **Diapositivas o video pregrabado en lugar de software en vivo** ([AI Tinkerers](https://aitinkerers.org/p/what-makes-a-great-demo-at-ai-tinkerers)).
10. **Disculparse al empezar** ("está medio roto"), porque baja las expectativas antes de mostrar nada ([guía de demos](https://blogs.reskilll.com/hackathon-demo-presentation-tips-pitch-3-minutes-win-2026/)). Es mejor nombrar la limitación con seguridad.
11. **Herramientas de nicho para desarrolladores ante un público general.** Pueden ganar con el jurado, pero en voto popular pierden contra el dolor diario visible (caso Relativity).

---

## 5. Top 7 patrones, ordenados por frecuencia de victoria

Base: las 91 posiciones (ganadores y segundos lugares) de 9 hackathons de Supabase (LW5, LW6, LW7, LW8, OSS, LW X, LW12, LW13 y LW15), clasificadas por mí con varias etiquetas posibles por proyecto. Ordené por las victorias recientes (LW13 y LW15, 20 premios), que reflejan el gusto actual del equipo, y desempaté por el total.

| Puesto | Patrón | Recientes (de 20) | Total (de 91) | Evidencia en voto público |
|---|---|---|---|---|
| 1 | IA que transforma un input propio en un resultado visual o compartible | 8 | 16 | Alta (Wordware, restorePhotos, ChatGPTPrank) |
| 2 | Dolor cotidiano resuelto en un gesto | 8 | 16 | Alta (Hotlighting le ganó al jurado; DocuClarity) |
| 3 | Juego o mecánica lúdica | 7 | 27 | Alta (Hoggle, Utah, Doodle FFA) |
| 4 | Multijugador / tiempo real / ranking en vivo | 4 | 12 | Muy alta en sala (party games con QR) |
| 5 | Cuerpo o sensores como input (cara, ojos, voz, manos, música) | 3 | 8 | Alta en demo de escenario (Hoggle) |
| 6 | Nostalgia o cultura pop compartida | 2 | 9 | Alta (Hoggle, roasts, memes) |
| 7 | Herramienta para desarrolladores de Supabase | 1 | 27 | Baja (gana con jurado, pierde en voto popular) |

Lectura: los ganadores recientes combinan 2 o 3 patrones a la vez. Brainrot GPT = transformación + nostalgia + dolor (estudiar). NTB = juego + nostalgia + tiempo real. Hoggle = cuerpo + nostalgia + juego. Para el 10-dic, la combinación más fuerte que sugiere la evidencia es **juego o transformación + la sala participa con su celular + Realtime visible + una referencia local o generacional**, y en lo posible con un dolor real detrás para la parte de "plata".

---

## No verificado

- Las funciones de Supabase de la mayoría de los ganadores: los posts no las detallan, solo las revisé en los repos de Whisker Jam, Gaze, NTB, SupaClicker, Aryn y Brainrot.
- Que el equipo de NTB Sticker sea chileno (solo hay indicios en los nombres de usuario).
- La mecánica exacta de voto en la página de la ciudad: qué ve el votante (¿captura, descripción, link?) y si se exige login para votar. Tampoco hay rúbrica para el jurado local ni para el global.
- Los nombres de finalistas que aparecen en supabase.com/builderday parecen de relleno (por ejemplo "Gig map"), no proyectos reales.
- Las cifras de Wordware (7,3 M), fly.pieter.com (USD 1 M de ARR) y ChatGPTPrank las reportan los propios autores. El estado actual de fly.pieter.com está en disputa.
- La clasificación por patrones es mía y con varias etiquetas por proyecto; los conteos son aproximados (±2).
- No encontré ganadores de People's Choice de Devpost, MLH ni AI Tinkerers con detalle: las páginas de resultados de AI Tinkerers devolvieron 403. Hack the North 2025 no publica el ganador de People's Choice en lo que encontré.
- No hubo hackathons de Supabase en 2026 (LW16/LW17) con ganadores publicados. El Builder Day es el primero de 2026.
