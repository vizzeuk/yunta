# Rondas del juez

## 16:35 · Ronda 0 · idea · 3.6/10 · No gana aún
Tendencia: primera ronda. Juzgo `.hack/ref/brief-original.md` tal como está, para el formato Builder Day (90 min, solo, voto de la sala desde el celular, FUN, Supabase visible, jurado local y luego Supabase global). Sin producto, sin BRIEF.md ni PITCH.md.

Pesos: TRACK.md no trae rúbrica; uso lo que dice que se ve (FUN, que funcione, que Supabase luzca) más los criterios de LW15 (creatividad, impresión técnica), ajustados al filtro del voto en sala. Valor pesa igual que el criterio más pesado (25 %).

| criterio | peso | puntaje | evidencia (del brief) |
|---|---|---|---|
| Voto de sala (se entiende en 10 s y la sala participa desde el celular) | 25 % | 3 | El votante entra con magic link (pide email y depende del correo y del wifi) y contesta de 5 a 7 preguntas abiertas antes de ver algo; el propio criterio de aceptación dice "en menos de 3 minutos". Los matches salen contra 20 perfiles **ficticios** del seed, no contra la sala. Lo único de la sala es una encuesta aparte. |
| FUN | 20 % | 3 | El recorrido termina en un dashboard con feed de Corfo y Start-Up Chile y un espacio "Mi startup". Es un LinkedIn para founders. Lo único con juego es la revelación simultánea de la dinámica. |
| Cabe y funciona en 90 min, repetible en escenario | 20 % | 2 | 11 tablas, unas 20 políticas RLS, 4 Edge Functions con LLM, pgvector con un modelo de embeddings aparte, pg_cron, 7 pantallas y un seed de 20 perfiles con 30 ítems. El reparto del brief no muestra nada usable antes del minuto 45 y no incluye el deploy: el formato pide el link antes del minuto 30. |
| Supabase a la vista | 15 % | 6 | Usa casi todo (Auth, RLS con security definer, trigger, pgvector, Edge Functions, Realtime, pg_cron), pero casi nada se ve: pg_cron corre una vez al día, pgvector preselecciona por detrás y Realtime solo aparece en la dinámica entre dos cuentas demo. El desbloqueo de contactos por RLS es el único momento de Supabase que se puede mostrar. |
| Creatividad (no es copia) | 10 % | 3 | Matching de cofounders ya hay varios: YC, Niilo, WeFoundy, KeFounder y **Pairwise** ("structured interviews", el mismo gancho del entrevistador, lanzado este año). Los matchers de compañeros de hackathon están entre los proyectos más repetidos de Devpost y Devfolio. Lo nuevo de verdad es la revelación simultánea que desbloquea contactos. |
| Complejidad técnica (jurado global revisa el repo) | 10 % | 6 | En papel el multiagente, el RLS cruzado y el trigger son sólidos. Usar pgvector para 20 perfiles es sobreingeniería que el jurado nota. |
| Valor (lente) | 25 % | 4 | El dolor existe, pero esta noche no le pasa a la sala: **el Builder Day es solo por regla**, así que "armar equipo para la hackathon" no aplica hoy. ¿Por qué no basta ChatGPT? Porque falta la red de personas, y la demo la reemplaza con perfiles inventados. El feed es lo que ya hacen Niilo y Founders Today, y con 30 ítems cargados a mano es una fachada. |

Total: (3.55 + 0.25 × 4) / 1.25 = **3.6**

**Por qué perderíamos**
1. **La sala no juega.** El votante pone su email, espera el magic link y escribe varios minutos para terminar emparejado con alguien que no existe (perfil del seed). En la misma sala, otro proyecto le pide un QR y le da un resultado en 10 segundos. Es el error 8 ("pedir registro antes de dar valor") y va contra el patrón que más votos convierte: quien jugó, vota.
2. **Es "otra plataforma de cofounders" y no tiene FUN.** El jurado local y el de Supabase ya vieron YC Co-Founder Matching y decenas de "hackathon teammate finders". Un dashboard con un feed de convocatorias no compite en la categoría "más divertido", que es un criterio formal.
3. **No cabe en 90 minutos y el link llega tarde.** Es una plataforma de un año comprimida en una sesión. Sale a medio terminar (error 5) o como fachada con datos falsos (error 6). Además, el gancho del pitch se cae: si se pregunta "levanten la mano los que llegaron sin equipo" en un evento solo por regla, la levantan todos y el dato no dice nada.

**Ideas para ganar** (ordenadas por impacto en votos, escenario y jurado de Supabase; ★ = las 3 que haría sí o sí)

| # | Qué es | Por qué suma | Supabase que luce | ¿Cabe en 90 min? |
|---|---|---|---|---|
| ★1 | **La sala es el pool.** QR, Auth anónima, 3 preguntas de un toque (rol, qué te mueve, cómo trabajas) y una frase libre. En menos de 30 s tienes tu tarjeta y tu dupla, que es otra persona **real de la sala**, a metros tuyos. El seed queda solo como respaldo marcado si a los 30 min hay poca gente. | Es el patrón 1 (la sala desde el celular) más el meta-humor sobre el evento (patrón 9). La red existe de verdad en la demo, y el que jugó vota. | Auth anónima, Postgres con RLS, Realtime | Sí: es más chico que lo del brief |
| ★2 | **Pantalla grande "la sala" en Realtime.** Una vista `/sala` para el proyector: cada persona que entra aparece, y cuando el evaluador arma una dupla se dibuja la línea con su veredicto de una línea. Contador: "N founders, M duplas". | En el escenario esta pantalla es la demo. Se ve que Supabase funciona sin tener que explicarlo, y el jurado global lo reconoce de inmediato (Whisker Jam, NTB). | Realtime (postgres_changes) y Presence | Ajustado: grilla con líneas, no un grafo de fuerzas |
| ★3 | **Misión cara a cara.** Tu dupla recibe "la pregunta incómoda". Se buscan en la sala, cada uno escribe el código de 4 dígitos del otro (prueba de que se conocieron) y recién ahí se revelan las respuestas y se desbloquean los contactos. El desbloqueo lo hace cumplir RLS más un trigger, no la interfaz. | Convierte la app en un juego físico dentro de la sala. Da el momento de escenario ("levanten la mano los que encontraron a su dupla") y conserva la mejor idea del brief. | RLS con `security definer`, trigger y Realtime | Ajustado; sin las preguntas, solo con el código, sí cabe |
| 4 | **Veredicto picante.** El evaluador entrega un pronóstico con humor chileno: por qué funcionarían, "dónde van a pelear" (los 2 riesgos) y un nombre para la dupla. | FUN y el patrón del espejo (la IA te dice algo de ti); es lo que la gente captura y comparte. | Edge Function (o route handler) detrás de `lib/llm.ts`, con un respaldo de plantilla marcado | Sí: es un prompt y se escribe antes |
| 5 | **La encuesta dentro del onboarding.** Una de las 3 preguntas es "¿con quién sigues después de hoy?" y la pantalla grande muestra la respuesta en barras en vivo. | Le da al pitch su "X % de esta sala" sin un formulario aparte. | Agregado en Postgres (vista) y Realtime | Sí |
| 6 | **Embeddings con gte-small dentro de la Edge Function** (`Supabase.ai`, sin key externa) para mostrar "tu opuesto complementario". | Es pgvector de verdad, y el jurado global lo premia (Aryn, Mejor IA LW15). Solo vale si se muestra en pantalla. | pgvector y Edge Functions | Ajustado: el deploy de la Edge Function es el riesgo |
| 7 | **Ranking en vivo** de "la dupla más improbable" y "la primera en encontrarse". | Competencia visible (patrón 8) y una razón para volver a mirar la pantalla. | Realtime y una vista en Postgres | Sí, si existe el 2 |
| 8 | **Tarjeta compartible** "Mi dupla del Builder Day" (imagen OG). | Lleva la app fuera de la sala. | Storage o OG dinámica | Ajustado; la última prioridad |

**3 mejoras** (si solo hay tiempo para tres)
1. Reemplazar el seed y el magic link por "la sala es el pool": Auth anónima, 3 toques y la dupla real en menos de 30 s → Voto de sala +5, Valor +2 · cabe en 25-30 min de la sesión.
2. Agregar la pantalla `/sala` en Realtime como la demo del escenario → Supabase +2, FUN +2 · ~20 min.
3. Agregar la misión cara a cara con desbloqueo por RLS (código de 4 dígitos), quitando la dinámica de 3 preguntas si falta tiempo → FUN +2, Creatividad +3 · ~20 min.
Con las tres, estimo que la idea pasa de 3.6 a cerca de 7 (podio). Con el veredicto picante (4) llega a 7.3-7.5.

**Recortar sin pena**
- Dashboard con feed de noticias, convocatorias y fondos; también `refresh-radar` y pg_cron. Es invisible en una demo, es fachada con 30 ítems puestos a mano y es lo que ya hace Niilo.
- "Mi startup", `fit-opportunities`, `startups`, `startup_members` y `startup_fits`.
- Magic link. Se cambia por Auth anónima.
- La entrevista de 5 a 7 preguntas abiertas con repregunta. Se cambia por 3 toques y 1 frase.
- 20 perfiles ficticios como pool principal: quedan 6, solo como respaldo marcado.
- `profile_private` como tabla aparte, si el desbloqueo se resuelve con una política sobre `pairs`. Meta: 3 o 4 tablas.
- Los 4 usos, los VCs y el modelo de 7 fuentes con US$2,99. Al final queda una sola línea: "lo pagan los organizadores de hackathons, universidades y eventos que quieren que su gente salga con equipo" (es lo que cobran Brella y Grip, pero para eventos de founders).

**La pregunta más peligrosa del jurado:** "¿En qué se diferencia de YC Co-Founder Matching o de Pairwise, y cuántas personas de esta sala hicieron match de verdad?" Con el brief actual la respuesta es "con perfiles de prueba". Con ★1 y ★2, la respuesta es un número en la pantalla grande.
**Ya existe:**
- Cofounders con entrevista de IA: Pairwise (structured interviews, 2026), Founders Match, Cofoundr, Startives Match, YC CFM, Niilo y KeFounder.
- Matchmaking en eventos: Brella, Grip, Swapcard y b2match, todos B2B. Sugieren reuniones 1 a 1 dentro de una app y nada se ve en una pantalla compartida.
- Hackathons: decenas de matchers de compañeros en Devpost y Devfolio. Ctrl+F dice hacer "live team matching during events" y Devmate usa 3 agentes con matches explicados.
- No encontré nada que muestre a la sala en un proyector con las duplas apareciendo en vivo y un desbloqueo que exija conocerse en persona. Ahí está el espacio.
**Prueba del extraño (sobre la pantalla prometida, "la tesis y Entra con tu email"):** ¿qué es? "El hogar digital del founder", que no dice nada · ¿para quién? founders, en general · ¿qué hizo por mí? nada hasta terminar 3 minutos de entrevista · ¿qué hago ahora? dar mi email → **falla**.
**Calidad visual (D):** no aplica, no hay producto. Tampoco hay línea **Marca**.
**Señales de IA:** no aplica. El nombre todavía es `[NOMBRE]`, y con un nombre genérico se pierden votos desde la tarjeta.

### Respuesta del líder
<!-- La escribe el líder, no el juez. Una línea por cada punto de "Por qué perderíamos" y cada mejora: -->
<!-- - <punto> → aceptado: tarea <id> | rechazado: <razón concreta> -->
