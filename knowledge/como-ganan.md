# Cómo se ganan las hackathons (foco: ganar solo en una hackathon de agentes)

Investigación del 5-dic-2026 para Hack Infra Futuro 2026 (24 h, Santiago, ~500 personas; tracks "Agent-ready government", "Agent infrastructure" y Payku; premio "Mejor uso de ElevenLabs"). Cada caso tiene su fuente. Lo que no pude confirmar con una fuente primaria está marcado **[sin verificar]**. Lo que es interpretación mía está marcado **(inferencia)**.

**Hallazgo incómodo primero:** en los eventos **presenciales de 12 a 40 horas** que revisé, los primeros lugares generales los ganaron casi siempre **equipos de 2 a 4** (ElevenLabs Worldwide: los 18 podios de ciudad eran equipos; Claude Opus 4.8 Build Day: los 3 primeros, duplas). Las victorias **en solitario** se concentran en dos lugares: **formatos online de una semana o más** (hackathons de Claude Code, Google ADK, Bolt) y **premios de categoría o de sponsor** (fal.ai, Kong "Best Solo", MLH/Cloudflare). Un juez que evaluó tres hackathons dice que el tamaño del equipo "no movió el puntaje" y que a los que iban solos les fue bien ([kurbaitaev](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l)). Conclusión para mañana: apunta al premio del track **y** al de un sponsor con el **mismo** producto, y compensa la falta de equipo con preparación, alcance estrecho y agentes en paralelo.

---

## 1. Affaan Mustafa y Zenith (Anthropic x Forum Ventures, NYC, sep-2025)

| Dato | Qué está verificado |
|---|---|
| Evento | "Forum X Anthropic Hackathon: Agentic AI for Zero-to-One Company Building", viernes 12-sep-2025, Nueva York. **Un solo día**, sala curada de ~75 personas. Tres tracks: Zero-to-One Agents, Agentic Workflows y "A Tool To Use & Sell". Consigna: "Ship a working demo by day's end". Ejemplos del tema: **customer discovery, validación y outreach** ([Forum Ventures](https://www.forumvc.com/forum-ventures-x-anthropic-ai-hackathon), [Luma](https://luma.com/9reainnk)) |
| Equipo | **Dos personas, no fue solo.** Affaan lo dice él mismo: "won the Anthropic x Forum Ventures hackathon with zenith.chat alongside @DRodriguezFX - completely using Claude Code" ([shortform guide de ECC](https://github.com/affaan-m/everything-claude-code/blob/main/the-shortform-guide.md); [README de ECC, sección Background](https://github.com/affaan-m/everything-claude-code)). El compañero es **David Rodriguez** (full-stack + IA según [zenith.chat](https://zenith.chat)). En su web: "won first place with my teammate" ([affaanmustafa.com](https://affaanmustafa.com)). Los artículos de Medium que hablan de un "solo developer" **se equivocan** |
| Qué construyeron | **Zenith**: plataforma de investigación de clientes con IA. El fundador conversa con "clientes sintéticos" (personas generadas) que reaccionan y objetan como prospectos reales, para validar PMF y disposición a pagar **antes** de construir. Flujo: idea → investigación e ICP por agentes → entrevistas con personas sintéticas → validación con clientes reales, que realimenta a las personas ([zenith.chat](https://zenith.chat)). Antes se llamó "PMF Probe" ([36Kr](https://eu.36kr.com/en/p/3823966768943239)) |
| Premio | Primer lugar. ~USD 15.000 en créditos de API de Anthropic (no efectivo) ([36Kr](https://eu.36kr.com/en/p/3823966768943239)). Forum no publica montos |
| Cómo lo construyeron | "Entirely with agentic workflows" / "completely using Claude Code" (fuente primaria). Affaan llevaba **~10 meses** usando Claude Code a diario y llegó con su configuración afinada (agentes, skills, hooks), que después publicó como **Everything Claude Code (ECC)**. 36Kr cita que "no escribió una sola línea a mano" [sin verificar fuera de 36Kr] |
| "8 horas" y "74 endpoints" | **[sin verificar / en conflicto]**. 36Kr y un compendio chino dicen ~8 horas; la propia zenith.chat dice "built in a weekend" y que siguieron construyendo después. Los **74 endpoints**, Next.js 15 + FastAPI + Claude Haiku 4.5 + Supabase + Cloud Run vienen de la página **actual** del producto, no prueban lo que había en la demo |
| Criterios y jurado | No publicados. Forum es una aceleradora pre-seed: el jurado probable eran inversionistas y mentores (Forum, Anthropic, Scalestack) [sin verificar quién juzgó] |
| La demo | No hay registro público de la demo |

**Por qué ganó (inferencia, con lo verificable):**
1. **Calce exacto con el tema.** El tema pedía agentes para "customer discovery, validation, outreach" y Zenith es literalmente eso. Además, el jurado (gente de una aceleradora) **vive** ese dolor: es un producto que ellos mismos usarían.
2. **La ventaja estaba preparada antes del evento**: no el producto, sino el **arnés** (configuración de Claude Code, agentes y flujo). El tiempo del día se fue en el producto, no en pelear con la herramienta.
3. **Dos perfiles complementarios** (IA/backend + full-stack/IA).

**Qué sacar de ECC sin instalarlo entero** (de sus guías): skills como superficie principal; subagentes para liberar contexto; hooks para automatizar formato, lint y recordatorios; "context window is precious" (menos de 10 MCP y menos de 80 tools activas); `/fork` o git worktrees para trabajo en paralelo **sin solaparse**; "how much can you get done with the minimum viable amount of parallelization"; compactar a mano en cortes lógicos; no sobrediseñar la configuración ([shortform](https://github.com/affaan-m/everything-claude-code/blob/main/the-shortform-guide.md), [longform](https://github.com/affaan-m/everything-claude-code/blob/main/the-longform-guide.md)). Su AgentShield se construyó en la hackathon de Claude Code de feb-2026 y **no** figura entre sus ganadores.

---

## 2. Casos (12) con lo que decidió cada uno

Formatos: **P** = presencial, **O** = online. "1 persona" significa que la fuente acredita a una sola persona; si no lo dice explícitamente, va marcado.

| # | Quién (tamaño) | Evento y formato | Qué construyó (1 línea) | Factores decisivos según la fuente | IA para construir | Fuente |
|---|---|---|---|---|---|---|
| 1 | Affaan Mustafa + David Rodriguez (**2**) | Anthropic x Forum Ventures, NYC, sep-2025. P, 1 día, ~75 personas | Zenith: entrevistas con clientes sintéticos para validar PMF | Calce exacto con el tema; arnés preparado; producto que el jurado usaría | 100 % Claude Code con su configuración de 10 meses | Sección 1 |
| 2 | **Mike Brown**, abogado de lesiones personales (1 acreditado; no dice "solo") | Built with Opus 4.6 (Anthropic + Cerebral Valley), feb-2026. O, ~1 semana. 13.000 postulantes, 500 elegidos, 277 entregas | CrossBeam: agente que corrige solicitudes de permisos de construcción (ADU) en California y ayuda a municipios a procesarlas | Encuadre memorable ("no tenemos crisis de vivienda, tenemos crisis de permisos"); dominio propio; **una ciudad real (Buena Park) evaluando adoptarlo**; número antes/después (semanas → ~15 min, ~USD 3 por caso según blog de terceros) | No leyó ni escribió código; Claude Code + tests generados por Claude; router que carga solo 3 a 5 archivos de referencia por consulta | [Claude](https://claude.com/blog/meet-the-winners-of-our-built-with-opus-4-6-claude-code-hackathon), [kaels-lab](https://kaels-lab.pages.dev/ai/claude-code-hackathon-winners/) (cifras de este último [sin verificar]) |
| 3 | **Jon McBee**, ingeniero de software (**solo**) | Mismo evento, 2.º lugar | Elisa: IDE de bloques para niños; la IA escribe el código y un motor explica los conceptos | **Usuaria real en la demo**: su hija de 12 años lo usó para flashear un microcontrolador en su feria científica; volumen verificable (1.500+ tests) | Cero líneas a mano, ~40.000 generadas | Idem |
| 4 | **Bedirhan Keskin**, médico y luego ingeniero (1) | Built with Opus 4.7. O, ~5 días | Medkit: residentes practican encuentros clínicos simulados; un **calificador agéntico** puntúa contra guías clínicas publicadas | Dolor vivido ("terminas practicando con pacientes reales"); **3 facultades de medicina y una farmacéutica** listas para pilotear; evaluación contra una norma pública | Claude Code + Opus 4.7 | [Claude](https://claude.com/blog/meet-the-winners-of-built-with-opus-4-7-claude-code-hackathon) |
| 5 | **Paula Vásquez-Henríquez**, docente UDD Concepción, **Chile** (1) | Opus 4.7, 3.er lugar | Maieutic: IDE que obliga a escribir la especificación antes del código, apaga el autocompletado y compara spec contra código | Tesis clara contra la corriente (razonamiento sobre generación); interés académico real (U. de Houston propuso coescribir un paper) | Claude Code | Idem |
| 6 | **Benjamín Torralbo**, 20 años, Chiloé, **Chile**, sin experiencia previa programando (1, con su padre carpintero como experto) | Opus 4.7, premio "Keep Thinking" | MaestrIA: diagnostica reparaciones del hogar desde fotos, estima costo y conecta con maestros locales | **Eval medida**: un archivo de conocimiento sacado de entrevistas a su padre subió el puntaje de 74 % a 81 % sin tocar el prompt. Su consejo: **"Eval first, features later"** | Claude Code | Idem |
| 7 | Holly Tang + Austin Burgess (**2**) | Claude Opus 4.8 Build Day, SF, 13-jun-2026. **P, 12 h**, 310 de 1.500 postulantes | Tekton: reconstrucción 3D de arquitectura histórica con cadena de evidencia hasta la fuente | **Trazabilidad** ("evidence chain"); verificadores sub-agentes, 20/20 tests; no terminaron todo y mostraron una parte (la aguja de Notre-Dame) | PRD + tablero con ~50 tickets antes de construir y **flujos en paralelo**. Consejo: "Map the whole project before you build any of it" | [Claude](https://claude.com/blog/meet-the-winners-of-our-claude-opus-4-8-build-day-hackathon) |
| 8 | Tanmayi Dasari + Tejas Prabhune (**2**) | Mismo evento, 2.º | Sim Francisco: 10.000 residentes sintéticos de SF desde el Censo | **Resultado contrastable con la realidad**: predijo 81,3 % vs 83,8 % real y 70 % vs 70,38 % en la Prop A; bajaron costo 10-100x agrupando en ~300 personas | Claude | Idem |
| 9 | Boris Starkov + Anton Pidkuiko (**2**) | ElevenLabs Worldwide Hackathon, Londres, feb-2025. P, ~40 h; ~510 presenciales, 300+ proyectos | GibberLink: dos agentes de voz se reconocen como IA y cambian a un protocolo de sonido (ggwave) | **Un solo momento sorprendente y entendible en segundos** (un agente reserva un salón de bodas, el otro atiende, y cambian a "pitidos"); se viralizó; jurado **unánime** (Mati Staniszewski, Guillermo Rauch, James Hawkins, Anton Osika, a16z) | Plataforma conversacional de ElevenLabs como núcleo; ggwave por ser "lo más estable en el tiempo de una hackathon" | [ElevenLabs](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon), [TechCrunch](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language) |
| 10 | **Eve Silberman** (**solo**) | Misma hackathon, premio global de fal.ai (USD 24.000 en créditos) | Playcade: constructor de juegos con IA | Premio de **sponsor**: el producto depende del sponsor | — | [ElevenLabs](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon) |
| 11 | Dealwise (Yvonne Li + Jason Fan, 2) y Procuro (4) | Misma hackathon, 1.º en San Francisco y 2.º en Nueva York | Agentes de voz que **llaman por teléfono** a negocios reales para pedir cotizaciones o perseguir repuestos atrasados | Dealwise descubrió que una voz demasiado pulida hacía colgar y que pausas, acento y titubeos **generaban confianza**; Procuro impresionó con su demo **después de pivotear a la 1 a. m.** | ElevenLabs Conversational AI | [ElevenLabs](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon), [PostHog](https://posthog.com/blog/elevenlabs-hackathon) |
| 12 | Ignacio Aracena, Mauro Proto Cassina, Nicolás Spagnuolo, UdeSA (**3**) | "Push to Prod" de Anthropic + Kaszek + Digital House, Buenos Aires, may-2026. P, una jornada; 3.000 postulantes, 250 elegidos | **AgentPay**: plugin de Claude Code que intercepta cada instrucción de pago de un agente y la valida con **reglas determinísticas** (no con otra IA) antes de ejecutarla | Tema del momento (agentes que pagan) resuelto con seguridad verificable; el jurado valoró "autonomía sin comprometer la seguridad financiera". 1.º: USD 30.000 en créditos + USD 2.000 en efectivo | Claude Code | [iProUP](https://www.iproup.com/startups/67839-anthropic-premia-a-alumnos-universitarios-por-n-modelo-de-ia-que-combate-el-fraude), [Mercado](https://mercado.com.ar/innovacion/alumnos-de-la-universidad-de-san-andres-ganaron-un-hackaton-con-agentpay-antifraude) |
| 13 | **David Babu** (solo, Norteamérica) y **Giovanna Moeller** (solo, **Latinoamérica**, Brasil) | Google ADK Hackathon 2025. O, multi-semana; 10.400 participantes, 477 entregas | Energy Agent AI (multiagente para clientes de energía) y Edu.AI (agentes que corrigen ensayos y arman planes de estudio para Brasil) | Ganadores regionales: problema local concreto + orquestación multiagente visible. El gran premio lo ganó una dupla (SalesShortcut) | Google ADK | [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/adk-hackathon-results-winners-and-highlights) (tamaños contados por firma) |
| 14 | **Andrew Kew** (solo, 3.er lugar) | Kong Agentic AI Hackathon 2025. O | Agente SRE que vigila la configuración del gateway y hace **rollback** automático si detecta un error | Infraestructura de agentes con acción autónoma y recuperación. Criterios publicados: creatividad, profundidad técnica, impacto y **uso de Kong** | — | [Kong](https://konghq.com/blog/news/winners-of-kong-agentic-ai-hackathon) |
| 15 | **Cian (@mutaician)**, Kenia (**solo**, primera hackathon) | MLH Hacks for Hackers 2026, premio "Best AI Application Built with Cloudflare" | RepoX: convierte un repo de GitHub en un recorrido de aprendizaje interactivo | Premio de sponsor; el sponsor es infraestructura central (Workers como proxy de la API) | Antigravity + varios modelos por tarea (Pro para lógica, Flash para UI); problemas de contexto con repos grandes | [DEV](https://dev.to/mutaician/gemini-became-my-entire-hackathon-team-how-a-solo-dev-in-kenya-won-his-first-mlh-prize-building-2k27) |

Otros datos útiles:
- **Bolt "World's Largest Hackathon" (jun-2025, O, 4 semanas, 130.000 inscritos):** los 3 primeros aparecen acreditados a una persona (Adrian Humphrey con Tailored Labs, editor de video por lenguaje natural) [solo: sin verificar] ([Bolt](https://bolt.new/blog/2025-bolt-hackathon-winners)).
- **Pasal.id:** un desarrollador solo construyó con Claude Code una plataforma legal para Indonesia en una semana (1M+ artículos estructurados, prensa nacional) [puesto sin verificar] ([Code w/ Claude Tokio](https://claude.com/code-with-claude/session/tyo-ext-legal-platform-280-million)).
- **Chile:** dos de los seis premiados de Opus 4.7 son chilenos y uno tiene 20 años y no programaba. No encontré ganadores publicados de Platanus Hack 25 (Santiago, equipos de 1 a 5) [sin verificar].

---

## 3. Lo que dicen los jueces (criterios publicados y observados)

- **Rúbrica típica (4 o 5 criterios):** innovación, ejecución técnica, impacto/utilidad, presentación, diseño/UX. "Revisa la lista de premios antes de empezar a construir": los "Best use of [sponsor]" suelen tener menos competencia ([Builder's Guide](https://intercom.help/builderbase/en/articles/14836129-builder-s-guide-ch-15-how-judging-works)). Kong: creatividad, profundidad técnica, impacto y uso del sponsor.
- **Lo que de verdad separa a los ganadores**, según un juez de 3 hackathons ([kurbaitaev](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l)):
  1. **Si la demo corrió.** "El mayor diferenciador de puntaje".
  2. **Si dijiste qué es y para quién en la primera frase.** Abrir con contexto le comió hasta un tercio del tiempo a algunos equipos.
  3. **Si el alcance calza con el tiempo.** "Judgment under a constraint is the signal".
  4. **Si es memorable**: una identidad de una línea que un juez repite a otro.
  5. Nombrar **"qué se rompe primero"** subió puntajes; decir "nada" restó credibilidad.
  6. **No movieron el puntaje:** pulido más allá de lo legible, el stack, el tamaño del equipo, las slides.
- **John Kim (Push to Prod, dice tener 7-8 victorias):** "una hackathon es marketing"; trabaja hacia atrás desde lo que quieren sponsors y organizadores; **los sponsors son jurado y están en la sala: pregúntales qué premiarían**; "estás construyendo una demo, no un producto"; el camino feliz funciona y lo demás se simula; "el único momento wow tiene que ser real"; lo que falta se presenta como decisión ("lo dejamos fuera a propósito"); **empieza el video de respaldo con ~2 horas restantes** ([Push to Prod](https://getpushtoprod.substack.com/p/how-to-win-hackathons)).
- **ElevenLabs (observaciones desde el jurado):** premian necesidad humana real y perspectiva única. Un proyecto con buena demo **perdió porque "esto ya existe"** en herramientas comunes ([PostHog](https://posthog.com/blog/elevenlabs-hackathon)).
- **Hackathons de agentes:** los ganadores tenían **trazas visibles** (observabilidad), pruebas sistemáticas en vez de prompts sueltos, modelos chicos para pasos rutinarios y grandes para razonar, y un caso de uso concreto ([Holistic AI, Great Agent Hack 2025](https://www.holisticai.com/blog/what-we-learned-from-the-great-agent-hack-2025)).
- "La variable más débil limita el puntaje" (idea, ejecución, impacto, explicación); "la legibilidad es parte de lo construido" ([DEV](https://dev.to/jsb-securedme/what-ai-hackathon-winners-actually-have-in-common-1kla); es interpretación del autor sobre 5 ganadores).

---

## 4. Síntesis

### 4.1 Patrones que se repiten en los ganadores

1. **Calce literal con el tema o el track.** Zenith es el primer ejemplo del enunciado de Forum; AgentPay es "agentes que pagan con seguridad" en una hackathon de Anthropic; Kew hizo infraestructura para Kong en la hackathon de Kong. No hay que interpretar el track con creatividad, hay que **cumplirlo**.
2. **Un dolor con dueño y un número.** Permisos (Brown), residentes que practican con pacientes reales (Keskin), cotizaciones por teléfono (Dealwise). Siempre hay un rol concreto y un antes/después medible.
3. **Ventaja injusta de dominio.** Abogado, médico, cardiólogo, técnico de reparación, hijo de carpintero. Claude Code amplifica conocimiento que ya tenías; el dominio es el foso.
4. **La demo corre en vivo y tiene UN momento wow de 10 segundos.** GibberLink (los agentes cambian a sonido), la hija de McBee flasheando el micro, el agente que llama a un negocio real.
5. **Prueba verificable en vez de adjetivos.** Eval de 74 % → 81 %, 20/20 verificadores, 81,3 % vs 83,8 % real, una ciudad evaluando adoptarlo, 3 facultades listas para pilotear. Los jueces premian lo que pueden contrastar.
6. **El agente actúa y se ve trabajando, con barandas.** Llama, intercepta, corrige, hace rollback. Las barandas determinísticas (AgentPay) o los verificadores (Tekton) convierten "IA que podría equivocarse" en una fortaleza del pitch.
7. **La tecnología del sponsor es el núcleo, no un logo.** GibberLink no existe sin el agente de voz de ElevenLabs; RepoX depende de Workers; el premio de Kong exige "uso de Kong". Así se ganan los premios de sponsor, que es donde más ganan los que van solos.
8. **La velocidad viene de preparar antes y de planificar en paralelo.** Affaan llegó con 10 meses de configuración; Tekton escribió PRD y ~50 tickets antes de codificar y corrió flujos en paralelo. Nadie gana improvisando la herramienta.

**Cómo compensan los que van solos:** (a) dominio propio en vez de un compañero experto, o un experto al teléfono (el padre de Torralbo); (b) arnés de agentes preparado que hace de equipo; (c) alcance mínimo: un flujo de punta a punta; (d) usan a mentores y sponsors como su "PM" y su prueba con usuarios; (e) apuntan a premios de sponsor y de categoría, donde hay menos competencia; (f) graban el respaldo temprano porque no hay nadie más que lo haga.

### 4.2 Por qué pierden proyectos buenos

1. **La demo no corre** o se muestra en slides.
2. **Abren con contexto** (mercado, historia) y llegan tarde al producto.
3. **Alcance demasiado grande**: se lee como mal criterio, y nada queda terminado.
4. **Sin centro**: muchas funciones y ninguna frase que el juez recuerde.
5. **"Esto ya existe"**: ChatGPT o una app común ya lo hace (Badgermole).
6. **IA de adorno**: decir "usamos un LLM" no da puntos; si el agente no decide ni actúa, no hay nada que evaluar.
7. **Sponsor como logo**: lo usan en un rincón y el jurado del sponsor no lo ve.
8. **Promesas sin prueba**: "10x más rápido" sin medir; testimonios o números inventados.
9. **Se pasan del tiempo** o se desordenan con la pregunta "¿qué se rompe primero?".
10. **Último minuto**: links rotos, deploy caído, sin video de respaldo, wifi del recinto.

---

## 5. Playbook para ganar solo mañana

Para Vicente: CTO de una startup de voz con IA, full-stack, muy buen pitcher. Tu ventaja diferencial frente a 500 personas es **la voz en tiempo real**, y ElevenLabs tiene premio propio. No la escondas, pero tampoco la conviertas en el producto: la voz es la **interfaz** de un agente que **hace algo** sobre un sistema chileno real.

1. **Elige donde la victoria se apila.** Un solo producto que califique para un track principal **y** para "Mejor uso de ElevenLabs" (y, si es natural, Payku). No más de 2-3 sponsors, y cada uno imprescindible en el flujo. Ideas ya puntuadas en [sponsors/ideas-con-sponsors.md](sponsors/ideas-con-sponsors.md). **Mi recomendación:** el precedente más directo es AgentPay (1.º en la hackathon de Anthropic en Buenos Aires): un agente de voz que cobra o paga con Payku, donde **cada pago pasa por una baranda determinística** y la confirmación es por voz. Califica para Payku, Agent infrastructure y ElevenLabs a la vez. Si el track Payku resulta débil o la API no está disponible, el plan B es gobierno: un agente de voz que resuelve un trámite con citas verificables (estilo CrossBeam, con Croma o datos públicos).
2. **Cumple el track literalmente.** Lee el enunciado y usa sus palabras en tu frase de una línea. Si tienes que explicar por qué calza, no calza.
3. **En la primera hora, habla con los sponsors.** Pregunta a Payku y a ElevenLabs: "¿qué tendría que ver para ganar su premio?". Pide créditos o un cupón. Si alguien de Payku dice "eso no nos sirve", pivotea **ahora**, no a las 3 a. m.
4. **Escribe la frase y el guion de demo antes de una línea de código.** "<Rol> puede <acción> sin <dolor>, y el agente <qué decide o ejecuta>". El plan se construye hacia atrás desde la demo (así lo hace `/pitch`).
5. **Un dolor con dueño y un número.** Consigue un dato chileno real con fuente (cuánto demora hoy, cuánto cuesta, cuántos casos). Si puedes, llama a un usuario real (pyme, funcionario, contador) y cita una frase suya en el pitch. Es tu "padre carpintero".
6. **Un flujo de punta a punta funcionando a la mitad del tiempo (hora 12).** Todo lo demás se simula o se nombra como "siguiente paso, lo dejé fuera a propósito".
7. **Diseña el momento wow de 10 segundos y que sea real.** Ejemplo: un jurado habla por teléfono o al micrófono, en chileno, y en pantalla aparecen la transcripción, cada tool call y la baranda que **bloquea** un pago adulterado en rojo. Ese bloqueo es tu GibberLink.
8. **Muestra al agente trabajando.** Traza visible paso a paso, como en [diseno/patrones-app.md](diseno/patrones-app.md) (G1). Sin traza, el jurado asume que no hay agente.
9. **Prueba en vez de adjetivos.** Una mini eval (20-30 casos, incluidos ataques de inyección) con su resultado en pantalla: "resistió 18 de 20; los 2 que fallaron, la baranda los frenó". "Eval first, features later".
10. **Usa tu arnés como equipo, no como juguete.** Paralelismo mínimo viable: 2-3 sesiones en worktrees con tareas que no se pisan (backend/tools, interfaz, eval/datos). Plan y tickets primero, contexto limpio, menos de 10 MCP activos. Nada de configurar herramientas durante el evento.
11. **Confirma las reglas temprano**: si se permite código previo, qué modelo trae la API key "ilimitada", el formato y la duración del pitch, y si hay finalistas. Ajusta el guion a ese tiempo exacto.
12. **Respaldo grabado a las T-4 h, no a las T-30 min.** Video de 60-90 s del flujo funcionando, datos de demo cacheados, hotspot propio. Prueba todos los links y el deploy desde otro dispositivo.
13. **Ensaya los primeros 30 segundos en voz alta 10 veces.** Ahí se fija el puntaje. Tu experiencia en Red Bull Basement sirve, pero aquí **la demo es el pitch**: menos slides, más producto.
14. **Prepara "qué se rompe primero"** con una respuesta honesta y su mitigación. Junto con las 6 preguntas de `/pitch`, es lo que más credibilidad suma.
15. **Duerme 3-4 horas entre la hora 14 y la 18** si el flujo principal ya funciona. Un solista cansado presenta peor, y no hay compañero que te cubra.

### Estructura del pitch (3 minutos; ajústala al formato que confirmen)

| Tiempo | Qué | Cómo |
|---|---|---|
| 0:00-0:15 | **Qué es y para quién** | La frase de una línea, sin contexto previo. "X es un agente de voz que <hace> para <rol>". |
| 0:15-0:35 | **Dolor con número** | Un caso concreto chileno + el dato con fuente (o la cita del usuario real que llamaste). |
| 0:35-2:05 | **Demo en vivo, un flujo** | Hablas o hace hablar a un jurado → el agente consulta/ejecuta (traza visible) → **momento wow** (p. ej., la baranda bloquea el pago adulterado) → resultado final. Nombra al sponsor mientras se ve trabajando ("esto es ElevenLabs escuchando…", "aquí Payku genera el link…"). |
| 2:05-2:25 | **Por qué funciona y es seguro** | Una línea de arquitectura + la prueba: "eval de N casos, X % correcto, ataques bloqueados por reglas determinísticas, no por otra IA". |
| 2:25-2:45 | **Negocio** | Quién paga, cuánto y por qué ahora. Tres números, nada más. |
| 2:45-3:00 | **Cierre** | Qué sigue (piloto con quién) y la frase que quieres que el jurado repita. |

Si el pitch es de 2 minutos: corta "por qué funciona" a una frase y el negocio a una línea; la demo nunca baja de 60 s. Si es de 5 minutos: agrega un segundo caso corto en la demo (el camino de error) y 30 s de "qué se rompe primero y cómo lo cubro".

### Primeras 2 horas

| Minuto | Acción |
|---|---|
| 0-20 | Escuchar el kickoff y las reglas. Anotar: formato y duración del pitch, criterios, premios por sponsor, si se permite código previo, modelo de la API key, hora de entrega. |
| 20-50 | Recorrer los stands de Payku y ElevenLabs (y de 1 sponsor más como máximo). Preguntar qué premiarían, pedir credenciales y créditos. Probar las keys ahí mismo. |
| 50-80 | Elegir la idea con `/pitch` (ideas ya preparadas + lo que dijeron los sponsors). Escribir la frase de una línea, el momento wow y el guion de demo de 3 minutos. |
| 80-105 | Plan: tickets pequeños con un flujo de punta a punta, repartidos en 2-3 worktrees que no se pisen. Un starter desplegado en Vercel con "hola mundo" funcionando. |
| 105-120 | Primera llamada real a cada API externa (Payku sandbox, ElevenLabs agente con 1 tool). Si algo no responde, decidir el mock ahora. |

### Últimas 4 horas

| Tiempo restante | Acción |
|---|---|
| T-4:00 | **Congelar funciones.** Solo arreglos del flujo de la demo. Deploy de producción y prueba desde el celular. |
| T-3:45 | Grabar el video de respaldo (60-90 s). Cachear datos de demo. Revisar que la baranda/eval muestre su resultado. |
| T-3:00 | Slides mínimas (máximo 6) y README/entrega: frase, video, link, cómo probarlo, qué es real y qué es simulado (en nota al pie, no en el hero). |
| T-2:30 | Primer ensayo cronometrado completo con la demo real. Corregir lo que se trabó. |
| T-2:00 | Ensayo frente a alguien (mentor, sponsor o participante) y pedirle que repita la frase del producto. Si no puede, cambiarla. |
| T-1:30 | Entregar en la plataforma **ya**, no al final. Verificar cada link desde otro dispositivo. |
| T-1:00 | Ensayar respuestas: "¿qué se rompe primero?", "¿en qué se diferencia de ChatGPT?", "¿quién paga?". 3 ensayos más del pitch completo. |
| T-0:30 | Equipo listo: batería, cargador, adaptador HDMI/USB-C, hotspot, pestañas abiertas en el orden de la demo, notificaciones apagadas, volumen probado (es una demo de voz). |
| T-0:10 | Respirar. Abrir con la frase. |

---

## Fuentes

- Affaan y Zenith: [README de ECC](https://github.com/affaan-m/everything-claude-code) · [shortform guide](https://github.com/affaan-m/everything-claude-code/blob/main/the-shortform-guide.md) · [longform guide](https://github.com/affaan-m/everything-claude-code/blob/main/the-longform-guide.md) · [zenith.chat](https://zenith.chat) · [affaanmustafa.com](https://affaanmustafa.com) · [Forum Ventures](https://www.forumvc.com/forum-ventures-x-anthropic-ai-hackathon) · [Luma](https://luma.com/9reainnk) · [36Kr](https://eu.36kr.com/en/p/3823966768943239) · [compendio jixiaxue](https://jixiaxue-kb.pages.dev/w/research/黑客松获奖项目灵感库/evidence/Anthropic-Forum-Ventures-NYC-2025-09/) (secundario)
- Hackathons de Claude: [Opus 4.6](https://claude.com/blog/meet-the-winners-of-our-built-with-opus-4-6-claude-code-hackathon) · [Opus 4.7](https://claude.com/blog/meet-the-winners-of-built-with-opus-4-7-claude-code-hackathon) · [Opus 4.8 Build Day](https://claude.com/blog/meet-the-winners-of-our-claude-opus-4-8-build-day-hackathon) · [kaels-lab (secundario)](https://kaels-lab.pages.dev/ai/claude-code-hackathon-winners/) · [Pasal.id](https://claude.com/code-with-claude/session/tyo-ext-legal-platform-280-million)
- ElevenLabs: [ganadores Worldwide](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon) · [PostHog desde el jurado](https://posthog.com/blog/elevenlabs-hackathon) · [TechCrunch sobre GibberLink](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language)
- Latinoamérica: [iProUP, AgentPay](https://www.iproup.com/startups/67839-anthropic-premia-a-alumnos-universitarios-por-n-modelo-de-ia-que-combate-el-fraude) · [Mercado, AgentPay](https://mercado.com.ar/innovacion/alumnos-de-la-universidad-de-san-andres-ganaron-un-hackaton-con-agentpay-antifraude)
- Agentes: [Google ADK](https://cloud.google.com/blog/products/ai-machine-learning/adk-hackathon-results-winners-and-highlights) · [Kong](https://konghq.com/blog/news/winners-of-kong-agentic-ai-hackathon) · [Holistic AI](https://www.holisticai.com/blog/what-we-learned-from-the-great-agent-hack-2025) · [Bolt](https://bolt.new/blog/2025-bolt-hackathon-winners) · [MLH solo, DEV](https://dev.to/mutaician/gemini-became-my-entire-hackathon-team-how-a-solo-dev-in-kenya-won-his-first-mlh-prize-building-2k27)
- Jueces y método: [kurbaitaev, DEV](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l) · [Push to Prod](https://getpushtoprod.substack.com/p/how-to-win-hackathons) · [Builder's Guide](https://intercom.help/builderbase/en/articles/14836129-builder-s-guide-ch-15-how-judging-works) · [DEV, patrones](https://dev.to/jsb-securedme/what-ai-hackathon-winners-actually-have-in-common-1kla)
