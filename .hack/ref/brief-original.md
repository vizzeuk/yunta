# Plataforma de matchmaking de founders — brief para hackathon Supabase

Dec 10, 2026 · @Vicente

## La idea en una línea

El hogar digital del founder: un dashboard con tu perfil, tu equipo y tu startup, un feed que se llena solo con noticias, convocatorias, fondos, eventos y hackatones, y un agente de IA que te presenta a las personas con las que de verdad podrías construir. El match es la puerta de entrada; el uso de todos los días es lo que viene después.

La tesis central: "la idea puede cambiar, el founder no". El perfil de la persona (valores, compromiso, estilo de trabajo, habilidades) es el activo; la idea es secundaria.

**El problema.** Mucha gente quiere emprender o ir a una hackathon y no encuentra con quién. No es que no haya gente, sino que no encuentran a alguien alineado con cómo piensan y trabajan. Terminan partiendo solos o con el amigo más cercano, aunque no sea el perfil correcto.

**Los cuatro usos de la plataforma:**

- Buscar cofounder para emprender (técnico, comercial, producto, diseño).
- Armar equipo para una hackathon específica.
- Sumarse a la idea de alguien que necesita completar su equipo.
- Que VCs y aceleradoras descubran founders y equipos con buen perfil.

**Lo que la mantiene viva después del match:** el dashboard. Un feed que se actualiza solo con noticias de IA y tecnología, convocatorias (YC, Start-Up Chile, aceleradoras, Corfo), eventos y hackatones; el espacio de tu equipo y tu startup; y alertas de oportunidades que calzan con lo que estás construyendo, sin que tengas que entrar a buscar.

## Opinión honesta

El problema es real y está bien elegido, pero "una plataforma para encontrar cofounder" ya existe varias veces en Chile y LatAm. Para ganar la hackathon y para que tenga futuro, hay que afilar un ángulo que nadie tenga.

**Lo que está muy bien:**

- La tesis "founder > idea" está respaldada por datos: los conflictos entre founders son la principal causa de fracaso en startups de alto potencial (ver Métricas).
- Pensar en la retención desde el día uno (el feed automático) es lo que la mayoría de las plataformas de matching no resuelve: haces match y no vuelves nunca.
- La dinámica de conexión es la mejor idea nueva que tienes. Convierte un match frío en una conversación con contenido.
- Encaja perfecto con Supabase (auth, base de datos, realtime, funciones programadas, búsqueda por similitud).

**Lo que hay que ajustar:**

- **Demasiado alcance.** Founders + hackatones + noticias + VCs + eventos + casos de éxito es un año de producto. En 90 minutos tienes que mostrar un flujo, no seis.
- **Competencia directa.** YC tiene matching gratis y global; en LatAm están Niilo (que ya tiene un agente de convocatorias y otro para buscar socio), WeFoundy, FoundersBase y KeFounder. Ser "otro más" no alcanza.
- **VCs es un problema de huevo y gallina.** Un VC no entra a una plataforma sin founders buenos adentro. Déjalo como visión en el pitch, no como feature del MVP.
- **Ojo con una contradicción.** Dices que importa el founder y no la idea, pero luego que los VCs "busquen ideas buenas". Para ser coherente: los VCs buscan founders y equipos con historial, no ideas.

**Mi recomendación de ángulo:** usar las hackatones como la "cita de prueba" entre cofounders. Una hackathon es un proyecto corto, con fecha, sin compromiso de equity: la mejor forma de saber si trabajas bien con alguien antes de fundar juntos. Ningún competidor está construido alrededor de eso, y estás literalmente en una hackathon para demostrarlo.

## Competencia en Chile, LatAm y global

Hay al menos seis plataformas que hacen matching de cofounders con público hispanohablante, pero casi todas terminan en el match. Ninguna junta un match evaluado por IA, un feed diario de oportunidades y un espacio para el equipo y la startup después de encontrarse.

| Plataforma | Alcance | Qué hace | Lo que no tiene |
| --- | --- | --- | --- |
| [YC Co-Founder Matching](https://ycombinator.com/cofounder-matching) | Global | Matching gratis, sin equity; perfiles, filtros e invitaciones | Nada local: sin convocatorias Corfo, eventos ni hackatones de Chile |
| [Niilo](https://niilo.co/) | LatAm | Comunidad de +90.000 founders registrados; agentes de IA para convocatorias y para buscar socio | El matching no es el centro; es una comunidad de aprendizaje |
| [WeFoundy](https://wefoundy.com/) | Hispano, con usuarios en Chile | Directorio de cofounders con filtros por rol y horas semanales; +600 perfiles; planes pagos por conversaciones | Sin feed de oportunidades ni dinámica para conocerse |
| [FoundersBase Chile](https://cl.foundersbase.com/) | Global con sección Chile | Matching, feed de comunidad, bolsa de trabajo, inversores | Producto global traducido, poco contenido local |
| [KeFounder!](https://kefounder.com/) | Argentina/LatAm | Swipe tipo Tinder, compatibilidad por porcentaje, chat al hacer match, perfiles verificados | Sin hackatones ni convocatorias |
| [Founders Today](https://founderstoday.org/es/opportunities) | Global | Cofounders, asesores, empleos, eventos y hackatones (varias funciones en lista de espera) | Aún en construcción |

Adyacentes: [Fundadoras](https://fundadoras.com/comunidad-fundadoras/) (comunidad pagada para fundadoras en Chile) y [Cofounder Cero](https://cofoundercero.com/blog/yc-cofounder-matching-guia) (programa con estructura para encontrar socio).

**Lectura:** el matching por sí solo es un commodity; lo que nadie resuelve bien es el después. Niilo es lo más cercano en contenido (tiene un agente de convocatorias), pero es una comunidad de aprendizaje, no un lugar para armar y hacer crecer un equipo. KeFounder tiene una revista, pero es editorial, no un feed personalizado. El espacio libre:

1. El post-match como producto principal: dashboard con feed, equipo, startup y eventos.
2. Contenido local chileno automatizado (Corfo, Start-Up Chile, hackatones y eventos de Chile).
3. Match evaluado por un agente de IA que lee perfiles completos, con una dinámica antes de compartir contactos.
4. Hackatones como prueba de equipo antes de fundar juntos.

## Métricas para el pitch

La cifra más fuerte: según Noam Wasserman (Harvard Business School), 65% de las startups de alto potencial que fracasan lo hacen por problemas entre founders, no por el producto o el mercado ([CNN Money](https://money.cnn.com/2014/02/24/smallbusiness/startups-entrepreneur-cofounder)). Eso valida directamente "la idea cambia, el founder no".

| Dato | Cifra | Fuente |
| --- | --- | --- |
| Startups nuevas con un solo founder (EE.UU.) | 23,7% en 2019 → 36,3% en el primer semestre de 2025 | [Carta, Solo Founders Report 2025](https://carta.com/sg/en/data/solo-founders-report/) |
| Peso de los solo founders en la plata levantada | 30% de las startups fundadas en 2024, pero solo 14,7% del capital en rondas priced | [Carta](https://carta.com/sg/en/data/solo-founders-report/) |
| Solo founders entre las startups que levantaron VC | 17%, frente a 35% del total fundado en 2024 | [Carta, Founder Ownership Report](https://carta.com/sg/en/data/founder-ownership-full-report/) |
| Matches en YC entre técnico y no técnico | 68% | [YC](https://www.ycombinator.com/blog/what-do-people-want-in-a-co-founder) |
| Matches promedio de quienes no están casados con una idea | 5,1 por persona, frente a 3,6 del promedio general | [YC](https://www.ycombinator.com/blog/what-do-people-want-in-a-co-founder) |
| Matches entre founders del mismo país | 55% | [YC](https://www.ycombinator.com/blog/what-do-people-want-in-a-co-founder) |
| Tiempo hasta la primera reunión | La mitad se juntó en 6,2 días o menos | [YC](https://blog.ycombinator.com/what-do-people-want-in-a-co-founder/) |

**Cómo contarlo:** cada vez más gente parte sola, a los que parten solos los financian bastante menos, y cuando sí hay equipo, la mayor causa de muerte es el equipo mal armado. Y el dato de YC sobre la gente sin idea fija prueba tu tesis con números: quien prioriza a la persona sobre la idea hace más matches.

**La métrica que no existe (y que puedes crear tú):** no encontré un dato público sobre cuántas personas en Chile o LatAm emprenden solas porque no encuentran a alguien alineado. Los datos de Carta y YC son principalmente de EE.UU. Propuesta: durante la hackathon pon un QR con una encuesta de 3 preguntas y muestra el resultado en vivo en el pitch.

1. ¿Has dejado de emprender o has emprendido solo por no encontrar socio? (Sí, dejé de emprender / Sí, emprendí solo / No)
2. ¿Cuál fue la razón principal? (No conozco a nadie / Conozco gente pero no alineada / No confío en desconocidos)
3. ¿Llegaste a esta hackathon con equipo completo? (Sí / No / Lo armé aquí)

Un "X% de esta sala" con datos frescos pesa más ante el jurado que cualquier estadística gringa.

## Diferenciación y features

El producto se diferencia porque un agente de IA entiende quién eres y evalúa con quién podrías construir, y porque la plataforma sigue siendo útil todos los días después del match.

**El match, hecho por agentes:**

1. **Onboarding conversacional.** En vez de un formulario, un agente entrevistador te hace 5 a 7 preguntas abiertas: quién eres, qué has construido, cuál es tu visión de la tecnología, qué quieres construir y por qué, cómo trabajas y qué te frustra de un equipo. Repregunta cuando la respuesta es vaga. El resultado es una tarjeta de founder: superpoderes, visión, estilo de trabajo, lo que le falta y señales de alerta.
2. **Agente evaluador, no comparación de variables.** Que dos personas sean full-time no es un match. El evaluador lee ambos perfiles completos y razona como lo haría un buen mentor: ¿se complementan?, ¿comparten visión?, ¿dónde van a chocar? Entrega un veredicto con su justificación, los dos riesgos principales de la dupla y preguntas para la primera conversación. Para que escale, primero se preseleccionan candidatos por similitud semántica y el evaluador solo revisa los 10 mejores.
3. **Dinámica de conexión.** Al aceptar un match, ambos responden preguntas que el evaluador eligió para esa dupla en particular, apuntadas a sus posibles fricciones. Las respuestas se revelan al mismo tiempo y recién ahí se desbloquean LinkedIn, Discord y Slack.

**Lo que te hace volver todos los días:**

4. **Dashboard del founder.** Un feed para hacer scroll con noticias de IA y tecnología, convocatorias, fondos Corfo, eventos y hackatones, personalizado según tu perfil y explicando por qué cada ítem te sirve.
5. **Tu equipo y tu startup.** Un espacio con la startup, sus miembros y sus avances. Un agente cruza lo que están construyendo con las convocatorias abiertas y avisa: "califican para este fondo, cierra en 12 días, les falta tal requisito".
6. **Comunidad activa.** Publicar avances, pedir ayuda o buscar a alguien puntual para un proyecto, para que la plataforma no se borre después de encontrar equipo.
7. **Eventos y networking (fase 2).** Juntas, eventos y hackatones creados dentro de la plataforma, con sponsors y con el matching aplicado a quién deberías conocer en cada evento.
8. **Historial de colaboración (el foso).** Después de una hackathon o proyecto, cada miembro responde en privado "¿volverías a trabajar con esta persona?". Esa reputación verificada mejora los matches y no la tiene nadie más.
9. **Conexión activa con VCs (fase 2).** Los fondos siguen startups y equipos con historial, ven sus avances y publican convocatorias y casos de éxito. Es una relación continua, no una base de datos.

## Modelo de negocio

La suscripción barata existe para sostener la plataforma y sumar masa de founders; el negocio está en el lado B2B: alianzas con VCs, aceleradoras, sponsors, fondos y programas públicos como Corfo y Start-Up Chile, y eventos propios financiados por empresas. Una suscripción de US$2,99 sola no alcanza: 1.000 founders pagando son unos US$3.000 al mes, suficiente para cubrir infraestructura e IA.

**Cómo crece el negocio (el ciclo):**

1. Suscripción muy barata y plan gratis generoso → muchos founders entran y completan su perfil.
2. Masa crítica de founders activos → se pueden organizar eventos, juntas de networking y hackatones propios.
3. Esos eventos los financian sponsors y empresas que quieren llegar a founders.
4. Con comunidad y eventos, llegan las alianzas: aceleradoras, VCs y programas como Corfo y Start-Up Chile publican convocatorias y buscan equipos dentro de la plataforma.
5. Más convocatorias y oportunidades en el feed → más founders se quedan y llegan otros nuevos, y el ciclo vuelve a empezar.

El primer obstáculo es el paso 1: conseguir volumen con un precio bajo. Por eso la adquisición inicial se apoya en hackatones, universidades y comunidades existentes, no en publicidad.

**Cómo cobra la competencia hoy:**

| Plataforma | Modelo | Precio |
| --- | --- | --- |
| [YC Co-Founder Matching](https://ycombinator.com/cofounder-matching) | Gratis; a YC le sirve como fuente de startups para invertir | US$0 |
| [WeFoundy](https://wefoundy.com/) | Explorar es gratis; se pagan créditos para iniciar conversaciones, sin suscripción | 9,99 € por 10 créditos; 29,99 € por 50 |
| [KeFounder!](https://kefounder.com/planes) | Freemium con tres planes pagos; los pagos incluyen apariciones en su revista | Plus US$4,99/mes o US$49/año; Pro US$9,99/mes o US$99/año; Startup US$19,99/mes o US$199/año |
| [Niilo](https://www.larepublica.co/empresas/felipe-santamaria-managing-director-de-rockstarts-afirmo-que-para-finales-de-julio-estaremos-por-las-25-000-descargas-en-nuestra-nueva-app-niilo-4161617) | Gratis con límite de uso; membresía para uso recurrente | US$20/mes (según entrevista a su cofundador) |
| [FounderPass](https://www.founderpass.com/pricing) (referencia) | Membresía de descuentos en herramientas para founders | US$99/año |

El rango para founders va de US$5 a US$20 al mes. Tu idea de US$2,99 queda bajo el más barato: sirve como precio de lanzamiento para entrar rápido, y se puede subir después sin perder a los primeros si les congelas el precio.

**Cómo cobraríamos nosotros:**

| Fuente | Quién paga | Precio tentativo | Qué recibe |
| --- | --- | --- | --- |
| Plan Free | Founders | US$0 | Perfil, entrevista con IA, 3 matches evaluados al mes, feed general |
| Founder Pro | Founders | US$2,99/mes o US$24/año de lanzamiento, congelado para los primeros; después US$4,99/mes | Matches evaluados ilimitados, radar personalizado con alertas, agente de convocatorias, ver quién vio tu perfil |
| Plan Equipo | Startups | US$9,99/mes por equipo (a validar) | Espacio de startup, fit con convocatorias, búsqueda de miembros puntuales, visibilidad ante fondos |
| Eventos y networking | Asistentes y organizadores | Entrada o comisión por ticket | Eventos con matching previo: a quién deberías conocer en cada uno |
| Sponsors | Empresas tech, universidades, corporativos | Patrocinio por evento o hackathon; convocatorias destacadas | Llegar a founders segmentados por rol, industria y etapa |
| Fondos y aceleradoras | VCs y aceleradoras | Suscripción mensual (validar con 3 a 5 fondos) | Seguir equipos con historial, publicar convocatorias y casos de éxito, recibir postulaciones filtradas |
| Perks y alianzas | Herramientas y servicios | Comisión por referido | Descuentos para miembros Pro |

**Dos cuidados:**

- **Costo de la IA.** Cada evaluación consume tokens. Por eso el plan Free tiene un límite y cada evaluación de una dupla se guarda para no repetirla.
- **"Cobrar por la información" es cobrar por información curada** (radar, alertas, acceso a eventos), nunca vender datos personales. Además de ser clave para la confianza, Chile tiene una nueva ley de protección de datos personales (Ley 21.719) que lo hace más exigente.

**Para el pitch:** "Gratis para empezar, US$2,99 para founders; los que pagan de verdad son los que quieren llegar a los founders."

## MVP para 90 minutos

La demo cuenta una historia de punta a punta en 3 minutos: un agente me entrevista, me presenta a alguien y me explica por qué, conectamos, y al entrar al dashboard ya veo convocatorias que calzan con lo que vamos a construir. El "wow" son dos momentos: el razonamiento del evaluador y la convocatoria que aparece para el equipo.

**El recorrido de la demo:**

1. **Entrevista con IA (onboarding rápido).** Un chat con el agente: 5 preguntas abiertas y una repregunta si algo queda vago. Al terminar, la tarjeta de founder se arma en pantalla: superpoderes, visión, estilo, lo que busca.
2. **Matches evaluados.** 3 a 5 tarjetas con el veredicto del evaluador: por qué podrían construir juntos, los dos riesgos de la dupla y una pregunta para romper el hielo. Nada de porcentajes por variables.
3. **Conectar y dinámica.** La otra persona acepta, ambos responden las preguntas elegidas para esa dupla, en vivo con Realtime en dos pantallas, y se desbloquean los contactos.
4. **Dashboard.** Feed para hacer scroll con noticias, convocatorias, fondos, eventos y hackatones, cada uno con una línea de por qué te sirve.
5. **Mi equipo y startup.** Crean la startup con una descripción de 2 líneas y el agente muestra las 3 convocatorias abiertas con mejor fit, con fecha de cierre.

**Queda fuera (va al pitch como visión):** pagos, eventos propios, panel de VCs, chat completo, reputación post-hackathon, comunidad con posteos y scraping en vivo.

**Antes de llegar (deja esto listo):**

- [ ] API key del modelo de IA, lista para guardarla como secreto en Supabase.
- [ ] Los prompts del entrevistador y del evaluador, escritos y probados a mano con 2 o 3 perfiles.
- [ ] 20 perfiles ficticios pero realistas de founders chilenos, con sus respuestas de entrevista, para el seed.
- [ ] Evaluaciones pre-calculadas para los perfiles seed, por si el modelo responde lento en vivo.
- [ ] 20 a 30 ítems reales para el feed (convocatorias, fondos, hackatones, eventos y noticias), con link, fecha de cierre, tipo y tags.
- [ ] La encuesta de 3 preguntas con su QR, nombre y logo simple.

**Reparto del tiempo:**

1. 0–5 min: proyecto en Supabase, secretos y lanzar el prompt al agente.
2. 5–25 min: esquema, políticas RLS y auth.
3. 25–45 min: entrevista con IA y tarjeta de founder.
4. 45–65 min: evaluador, tarjetas de match, conectar y dinámica.
5. 65–75 min: dashboard con el feed y la sección de startup con fit de convocatorias.
6. 75–82 min: cargar el seed y probar el recorrido con dos cuentas.
7. 82–90 min: congelar el código, ensayar el pitch y sumar los resultados de la encuesta.

**Plan B:** si algo se atrasa, se recorta en este orden: primero la sección de startup, después la dinámica en vivo (se muestra con datos seed). La entrevista y el evaluador no se recortan: son el diferenciador.

## Arquitectura en Supabase

Supabase es la columna de todo: Auth para las cuentas, Postgres con RLS para que cada dato lo vea solo quien debe, pgvector para preseleccionar, Edge Functions donde corren los agentes, Realtime para la dinámica y pg\_cron para el radar diario. Los agentes nunca corren en el navegador: la llave del modelo y la service role viven solo en las Edge Functions.

&#91;embedded content: arquitectura · 2 flujos, 8 piezas\]

El evaluador (destacado) es el diferenciador: lee perfiles completos en vez de comparar variables. Cuando se forma el equipo, el dashboard toma el relevo con el radar diario.

**Tablas:**

| Tabla | Campos principales | Para qué |
| --- | --- | --- |
| profiles | id (= auth.users), nombre, rol, ciudad, headline, avatar\_url | Datos públicos básicos |
| profile\_private | profile\_id, linkedin, discord, slack, email | Contactos; se liberan solo con conexión desbloqueada |
| interviews | id, profile\_id, messages (jsonb), status | Conversación de onboarding; privada |
| founder\_cards | profile\_id, resumen, vision, superpoderes\[\], estilo, busca, alertas\[\], embedding (vector) | Tarjeta generada por el entrevistador |
| match\_evaluations | id, profile\_a, profile\_b, veredicto, razones\[\], riesgos\[\], preguntas\[\], modelo, created\_at | Resultado del evaluador; se guarda para no repetir |
| connections | id, from\_id, to\_id, evaluation\_id, estado (pendiente / en\_dinamica / desbloqueada / rechazada) | Solicitudes y su estado |
| connection\_answers | connection\_id, profile\_id, pregunta\_idx, respuesta | Respuestas de la dinámica |
| startups | id, nombre, descripcion, etapa, industrias\[\], owner\_id, embedding | Espacio de la startup |
| startup\_members | startup\_id, profile\_id, rol | Equipo |
| feed\_items | id, tipo (noticia / convocatoria / fondo / evento / hackathon), titulo, organizacion, url, fecha\_cierre, tags\[\], resumen, embedding | Radar y dashboard |
| startup\_fits | startup\_id, item\_id, razon, created\_at | Convocatorias recomendadas para cada startup |

**Políticas RLS (lo más importante):**

| Tabla | Quién lee | Quién escribe |
| --- | --- | --- |
| profiles | Cualquier usuario logueado | Solo el dueño (`auth.uid() = id`) |
| profile\_private | El dueño, o quien tenga una conexión `desbloqueada` con él | Solo el dueño |
| interviews | Solo el dueño | El dueño agrega sus mensajes; el agente escribe con service role |
| founder\_cards | Cualquier usuario logueado | Solo el agente (service role); el usuario no puede inflar su propia tarjeta |
| match\_evaluations | Solo las dos personas evaluadas | Solo el agente (service role) |
| connections | Solo `from_id` y `to_id` | `from_id` crea; `to_id` acepta o rechaza; el paso a `desbloqueada` lo hace una función, no el cliente |
| connection\_answers | Las propias siempre; las del otro solo cuando ambos respondieron todo | Solo las propias |
| startups | Cualquier usuario logueado | Miembros del equipo; el owner gestiona miembros |
| feed\_items | Cualquier usuario logueado | Solo la función del radar (service role) |
| startup\_fits | Solo miembros de esa startup | Solo el agente (service role) |

Las reglas cruzadas (contactos desbloqueados, respuestas reveladas) se resuelven con funciones `security definer` como `is_unlocked(a, b)` y `both_answered(connection_id)`, usadas dentro de las políticas. Un trigger sobre `connection_answers` cambia la conexión a `desbloqueada` cuando ambos terminan.

**Agentes (Edge Functions):**

- `interview-agent`: recibe cada respuesta, decide la siguiente pregunta o repregunta, y al terminar genera la `founder_card` y su embedding.
- `evaluate-matches`: busca los 10 perfiles más cercanos con pgvector (filtrando roles complementarios) y le pide al evaluador un veredicto razonado para cada dupla; guarda en `match_evaluations`.
- `refresh-radar`: con pg\_cron una vez al día, lee las fuentes, resume, etiqueta y genera embeddings de cada ítem nuevo, y hace upsert en `feed_items`.
- `fit-opportunities`: para una startup, busca las convocatorias más cercanas por embedding y el modelo explica el fit en una línea.

**Realtime:** suscripción a `connections` y `connection_answers` para la dinámica en vivo, y a `feed_items` para que lo nuevo aparezca arriba del feed.

## Prompt listo para los agentes

Este bloque es autosuficiente: pégalo completo en tu harness al inicio. Antes, reemplaza \[NOMBRE\], \[MODELO\_EMBEDDINGS\] y \[DIM\], y ten listos los archivos de la carpeta `seed/`.

```text
# CONTEXTO
Vas a construir el MVP de [NOMBRE], una plataforma chilena para founders. Tesis: "la idea puede cambiar, el founder no". Es el hogar digital del founder: un agente de IA entiende quién eres y evalúa con quién podrías construir; después del match, un dashboard con feed de noticias, convocatorias, fondos, eventos y hackatones, y el espacio de tu equipo y tu startup. Estamos en una hackathon de Supabase de 90 minutos: prioriza una demo que funcione de punta a punta por sobre la completitud. Toda la interfaz en español de Chile, diseño limpio y mobile-first.

# STACK
Next.js (App Router) + TypeScript + Tailwind + Supabase: Auth con magic link, Postgres con RLS, pgvector, Realtime, Edge Functions (Deno) y pg_cron. El LLM se llama solo desde Edge Functions; la API key va como secreto de Supabase (LLM_API_KEY). Embeddings con [MODELO_EMBEDDINGS], dimensión [DIM]. Nunca expongas la service role key ni la API key al cliente.

# ORDEN DE TRABAJO (termina cada paso antes del siguiente)
1. Migraciones: esquema, RLS y funciones.
2. Auth y layout con navegación: Dashboard, Descubrir, Conexiones, Mi startup.
3. Entrevista con IA y tarjeta de founder.
4. Evaluador, tarjetas de match y conectar.
5. Dinámica de conexión con Realtime y desbloqueo de contactos.
6. Dashboard con feed.
7. Mi startup con fit de convocatorias.
8. Seed y prueba con dos cuentas.

# BASE DE DATOS
create extension if not exists vector;
- profiles(id uuid pk references auth.users, nombre text, rol text check in ('tecnico','comercial','producto','diseno','otro'), ciudad text, headline text, avatar_url text, created_at timestamptz)
- profile_private(profile_id uuid pk references profiles, linkedin text, discord text, slack text, email text)
- interviews(id uuid pk, profile_id uuid references profiles, messages jsonb default '[]', status text check in ('en_curso','completa'), created_at)
- founder_cards(profile_id uuid pk references profiles, resumen text, vision text, superpoderes text[], estilo text, busca text, alertas text[], embedding vector([DIM]), updated_at)
- match_evaluations(id uuid pk, profile_a uuid, profile_b uuid, veredicto text check in ('fuerte','posible','debil'), razones text[], riesgos text[], preguntas text[], modelo text, created_at, unique(profile_a, profile_b)). Guarda siempre profile_a < profile_b.
- connections(id uuid pk, from_id uuid, to_id uuid, evaluation_id uuid, estado text check in ('pendiente','en_dinamica','desbloqueada','rechazada') default 'pendiente', created_at, unique(from_id, to_id))
- connection_answers(connection_id uuid, profile_id uuid, pregunta_idx int, respuesta text, primary key(connection_id, profile_id, pregunta_idx))
- startups(id uuid pk, nombre text, descripcion text, etapa text, industrias text[], owner_id uuid, embedding vector([DIM]), created_at)
- startup_members(startup_id uuid, profile_id uuid, rol text, primary key(startup_id, profile_id))
- feed_items(id uuid pk, tipo text check in ('noticia','convocatoria','fondo','evento','hackathon'), titulo text, organizacion text, url text unique, fecha_cierre date, tags text[], resumen text, embedding vector([DIM]), created_at)
- startup_fits(startup_id uuid, item_id uuid, razon text, created_at, primary key(startup_id, item_id))

# RLS (habilitar en TODAS las tablas)
- profiles: select para authenticated; insert/update solo si auth.uid() = id.
- profile_private: select si auth.uid() = profile_id o is_unlocked(auth.uid(), profile_id); insert/update solo el dueño.
- interviews: select/insert/update solo el dueño.
- founder_cards: select para authenticated; sin políticas de escritura para clientes (solo service role desde Edge Functions).
- match_evaluations: select si auth.uid() in (profile_a, profile_b); sin escritura de clientes.
- connections: select si auth.uid() in (from_id, to_id); insert si auth.uid() = from_id y estado = 'pendiente'. Aceptar o rechazar con funciones accept_connection(id) y reject_connection(id) que validan que auth.uid() = to_id. El cliente nunca puede poner 'desbloqueada'.
- connection_answers: insert solo propias, solo si la conexión está 'en_dinamica' y el usuario es parte; select de las propias, o de las del otro si both_answered(connection_id).
- startups: select para authenticated; insert con owner_id = auth.uid(); update si es miembro.
- startup_members: select para authenticated; insert/delete solo el owner de la startup.
- feed_items: select para authenticated; sin escritura de clientes.
- startup_fits: select solo miembros de esa startup; sin escritura de clientes.
Funciones security definer con search_path fijo: is_unlocked(a uuid, b uuid) returns boolean (existe conexión 'desbloqueada' entre ambos); both_answered(conn uuid) returns boolean (ambos tienen sus 3 respuestas). Trigger after insert en connection_answers: si both_answered, cambia la conexión a 'desbloqueada'.
Función match_candidates(p_user uuid, k int): los k perfiles con founder_card más cercana por embedding, excluyendo al propio usuario y a quienes ya tienen conexión con él, priorizando rol distinto.

# AGENTES (Edge Functions; todas verifican el JWT del usuario)
1) interview-agent. POST {message}. Guarda el mensaje en interviews.messages y responde con la siguiente pregunta. Prompt de sistema:
"Eres un entrevistador de founders cálido y directo, chileno. Tu objetivo es entender a la persona, no su idea. Cubre en este orden: quién es y qué ha construido; su visión de la tecnología y hacia dónde va; qué quiere construir y por qué le importa; cómo trabaja (ritmo, riesgo, toma de decisiones); qué le frustra de un equipo; qué busca en un cofounder. Una pregunta a la vez, máximo 2 líneas. Si una respuesta es vaga o genérica, repregunta una vez pidiendo un ejemplo concreto. Después de 5 a 7 preguntas, cierra agradeciendo."
Al cerrar, una segunda llamada devuelve JSON {resumen, vision, superpoderes[3], estilo, busca, alertas[máx 2]} con la instrucción: "Resume este perfil de founder usando solo lo que dijo. No inventes. Las alertas son posibles fricciones de trabajar con esta persona, dichas con respeto." Calcula el embedding de resumen + vision + busca, haz upsert en founder_cards y marca la entrevista como completa.

2) evaluate-matches. POST {}. Llama match_candidates(usuario, 10). Para cada candidato sin evaluación previa, llama al evaluador con ambas tarjetas. Prompt de sistema:
"Eres un mentor de startups con experiencia armando equipos fundadores. Recibes dos perfiles. Evalúa si podrían construir una startup juntos. Considera: complementariedad real de habilidades, alineación de visión y ambición, compatibilidad de estilo de trabajo y de apetito de riesgo, y dónde chocarían. No premies similitudes superficiales: que ambos sean full-time o del mismo rubro no hace un buen match por sí solo. Responde JSON: {veredicto: 'fuerte'|'posible'|'debil', razones: [3 frases concretas que mencionen a ambos], riesgos: [2 fricciones probables], preguntas: [3 preguntas difíciles para su primera conversación, apuntadas a esos riesgos]}."
Guarda en match_evaluations y devuelve las evaluaciones ordenadas: primero 'fuerte', luego 'posible'; oculta 'debil'.

3) refresh-radar. Programada con pg_cron todos los días a las 8:00 hora de Chile. Lee una lista de fuentes (RSS o URLs en una constante), extrae ítems nuevos y el LLM devuelve {tipo, titulo, organizacion, fecha_cierre, tags, resumen de 2 líneas}. Calcula el embedding y hace upsert por url. Si una fuente falla, lo registra y sigue con las demás.

4) fit-opportunities. POST {startup_id}. Verifica que el usuario sea miembro. Busca los 5 feed_items de tipo convocatoria, fondo, hackathon o evento con fecha_cierre futura más cercanos por embedding a la startup, y pide al LLM una línea de por qué calzan para los 3 mejores. Upsert en startup_fits.

# PANTALLAS
1. Landing: la tesis y "Entra con tu email".
2. Onboarding: paso 1, datos básicos (nombre, rol, ciudad, headline); paso 2, chat con interview-agent con indicador de "pensando"; paso 3, la tarjeta de founder aparece con una animación; paso 4, contactos privados con el aviso "solo se comparten cuando ambos completan la dinámica".
3. Dashboard (home después del onboarding): feed para hacer scroll con los feed_items, filtros por tipo, chip de tipo, fecha de cierre destacada si quedan menos de 14 días, y una línea "por qué te sirve" calculada simple por tags en común con tu tarjeta (sin LLM). Los ítems nuevos aparecen arriba vía Realtime.
4. Descubrir: tarjetas de match con badge de veredicto, razones, riesgos y la primera pregunta sugerida. Botón "Conectar".
5. Conexiones: recibidas (aceptar o rechazar) y enviadas, con su estado.
6. Dinámica: las 3 preguntas de la evaluación de esa dupla. Mientras la otra persona no termina, mostrar "Esperando a [nombre]" vía Realtime. Cuando ambos terminan, revelar las respuestas lado a lado y mostrar LinkedIn, Discord y Slack.
7. Mi startup: crear startup (nombre, descripción de 2 líneas, etapa, industrias), sumar miembros desde tus conexiones desbloqueadas, y un bloque "Convocatorias para ustedes" con startup_fits.

# SEED
Script que carga seed/profiles.json (20 perfiles con founder_card y contactos ficticios), seed/feed_items.json (20 a 30 ítems reales) y seed/evaluations.json si existe (evaluaciones precalculadas). Genera los embeddings que falten. Crea dos usuarios demo (demo1 y demo2) con perfiles complementarios para mostrar la conexión completa.

# CRITERIOS DE ACEPTACIÓN
- Un usuario nuevo completa la entrevista y ve su tarjeta en menos de 3 minutos.
- Ve al menos 3 matches con veredicto, razones y riesgos.
- Con dos cuentas: conectar, aceptar, responder la dinámica y ver los contactos solo al final.
- El usuario A, consultando profile_private de B sin conexión desbloqueada, recibe vacío. Pruébalo con una consulta.
- El dashboard muestra el feed filtrable y Mi startup muestra convocatorias con fit.

# FUERA DE ALCANCE
Pagos, chat, eventos propios, panel de VCs, posteos de comunidad y reputación post-hackathon. Si sobra tiempo, déjalos como rutas "Próximamente" en la navegación.
```

## Pitch de 3 minutos

El pitch abre con la sala misma, prueba la tesis con datos, deja que la demo muestre al agente evaluador y cierra con un negocio B2B creíble.

1. **Gancho (15 s).** "Levanten la mano los que llegaron hoy sin equipo completo." Luego el resultado de la encuesta: "X% de esta sala ha emprendido solo o dejado de emprender por no encontrar socio".
2. **Problema (30 s).** La idea cambia, el founder no: el 65% de las startups de alto potencial que fracasan lo hacen por problemas entre founders. Y las plataformas que existen te dan un match por variables y ahí se acaba: nadie vuelve.
3. **Solución (20 s).** El hogar digital del founder: un agente de IA entiende quién eres y evalúa con quién podrías construir, y un dashboard te trae cada día convocatorias, fondos, eventos y hackatones para ti y tu equipo.
4. **Demo (75 s).** Entrevista con el agente → la tarjeta de founder se arma sola → matches con veredicto y riesgos → conexión y dinámica en vivo en dos pantallas → se desbloquean los contactos → dashboard con el feed → "Convocatorias para ustedes" en la startup.
5. **Por qué ganamos (20 s).** Los demás comparan variables; nosotros evaluamos personas. Los demás terminan en el match; nosotros empezamos ahí. Y todo es local: Corfo, Start-Up Chile, hackatones y eventos de Chile. Con RLS, tus contactos solo se comparten cuando ambos lo deciden.
6. **Negocio (20 s).** Gratis para empezar y US$2,99 al mes para founders, solo para sostener la plataforma. El negocio son las alianzas: sponsors que financian nuestros eventos, aceleradoras y VCs que buscan equipos, y programas como Corfo que necesitan llegar a founders. Partimos en Chile y luego LatAm.

**Preguntas probables del jurado:**

- *"¿En qué se diferencian de YC, Niilo o KeFounder?"* Ellos comparan variables o son comunidades de aprendizaje. Nosotros evaluamos personas con un agente y el producto principal es el después: dashboard, equipo, startup y oportunidades.
- *"¿Cómo consiguen usuarios con un precio tan bajo?"* Alianzas con organizadores de hackatones, universidades y comunidades: cada evento trae su gente y sale con equipos formados en la plataforma.
- *"¿Por qué volvería el usuario?"* El feed y las alertas le llegan sin que entre; vuelve cuando aparece una convocatoria o un evento que le sirve a él o a su equipo.
- *"¿Cuánto cuesta la IA?"* Cada evaluación de una dupla se hace una sola vez y se guarda; el plan gratis tiene un límite mensual.
- *"¿Qué pasa con mis datos?"* Los contactos están protegidos con RLS en la base de datos, no solo en la interfaz, y nunca vendemos datos personales.

## Ideas guardadas para después

Todo esto quedó fuera del MVP pero vale la pena conservarlo para la hoja de ruta.

- Pagos: Founder Pro (US$2,99/mes o US$24/año de lanzamiento) y Plan Equipo.
- Eventos, juntas de networking y hackatones creados dentro de la plataforma, financiados por sponsors, con matching previo de a quién conocer.
- Panel para VCs y aceleradoras (Chile Global Ventures, Platanus y otros): seguir equipos con historial, publicar convocatorias, casos de éxito y portafolio.
- Alianzas con programas públicos (Corfo, Start-Up Chile) para difundir convocatorias y, a futuro, postular a fondos que financien eventos y la plataforma.
- Comunidad activa: posteos de avances, pedir ayuda, buscar a alguien puntual para un proyecto.
- Casos de éxito de la comunidad: equipos que se conocieron aquí, aunque la startup no sea famosa, y alianzas entre startups.
- Reputación post-hackathon ("¿volverías a trabajar con esta persona?").
- Notificaciones push y resumen semanal por email del radar.
- Agente que ayuda a preparar postulaciones a convocatorias.
- Perks y descuentos en herramientas para miembros Pro, con comisión por referido.
- Plantilla de acuerdo entre cofounders después del match.
- Expansión a LatAm con fuentes locales por país.
