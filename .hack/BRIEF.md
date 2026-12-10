# Brief · Yunta (nombre de trabajo)

Estado: confirmado (ver ONBOARDING.md; reglas nuevas en TRACK.md)
Fuente: `.hack/ref/brief-original.md` + conversación de preparación (10-dic-2026)

## En una línea
La plataforma donde los founders arman su equipo (de 2 a 5 personas) y lo hacen crecer: la IA entiende quién eres, te muestra con quién podrías construir y un feed te trae las convocatorias, fondos, eventos y hackatones que calzan contigo y con tu equipo.

## Tesis
"La idea puede cambiar, el founder no." El perfil de la persona es el activo; la idea es opcional.

## Para quién
- Alguien que quiere emprender o ir a una hackathon y no encuentra con quién.
- Tres usos: buscar cofounder, armar equipo para una hackathon, sumarse a un equipo al que le falta un rol.
- VCs y aceleradoras: visión, no MVP.

## El core (lo que es el producto)

### 1. Onboarding individual (menos de 60 segundos)
Cada persona lo hace sola. No hay dinámica 1 a 1.
1. **Preguntas de un toque:**
   - Tu rol: técnico, comercial, producto o diseño.
   - ¿Has emprendido antes?: nunca, una vez, dos o más veces, o tengo una startup ahora.
   - ¿Cuánto tiempo le darías?: una hackathon, part-time o full-time.
   - ¿Qué te mueve?: IA, fintech, salud, educación, clima u otro.
   - ¿Cómo trabajas?: lanzar rápido, planificar o depende.
   - ¿Qué buscas?: cofounder, equipo para una hackathon o sumarme a un equipo.
   - ¿Qué perfil buscas?: uno o varios roles.
2. **Una frase:** qué busco y por qué.
3. **Al final, el link de LinkedIn o del CV.**
4. **Resultado:** la IA arma tu **ficha de founder**: superpoderes, estilo, lo que busca y posibles fricciones, dichas con respeto.

**Extras dentro del core (opcionales, con el botón "Tengo una idea"):** la idea en 2 líneas recibe una **evaluación** y una **lectura rápida de mercado**: competidores conocidos, riesgo principal, a quién venderle primero y qué perfil te falta. Sin cifras inventadas, rotulada como "lectura de la IA".

### 2. Descubrir con swipe
- Tarjetas de founders filtradas por el perfil que buscas.
- Cada tarjeta muestra por qué podrían construir juntos y dónde podrían chocar, según la IA.
- Swipe a la derecha si te interesa y a la izquierda si no.

### 3. Match mutuo, que libera el contacto
- Si ambos hacen swipe a la derecha, hay match y se libera el contacto: el link y un medio de contacto.
- La regla vive en la base de datos (RLS y una función), no en la pantalla: sin match, la consulta devuelve vacío.
- Extra: proponer una reunión ("hoy en el break", mañana o esta semana).

### 4. Equipos de 2 a 5
- Un match crea un equipo, o te suma al equipo que ya tiene la otra persona. Máximo 5, y lo controla la base.
- "Mi equipo" muestra los miembros, sus roles, el perfil que falta y las 3 convocatorias del feed que mejor calzan con el equipo.

### 5. Feed / dashboard (lo que te hace volver)
- Incluye noticias de IA y tecnología, convocatorias (Corfo, Start-Up Chile, aceleradoras), fondos, eventos y hackatones.
- Se puede filtrar por tipo, y el cierre aparece destacado si quedan menos de 14 días.
- Cada ítem trae una línea de "por qué te sirve", según tu ficha.
- En el MVP: 20 a 30 ítems reales precargados. La actualización diaria automática es la visión.

## Lo que se ve en el evento (90 minutos)
- La sala escanea el QR y entra **sin registro** (Auth anónima). Hace el onboarding, ve su ficha y hace swipe sobre **la gente de la sala**, más 6 perfiles de respaldo marcados como tales.
- Los matches y los equipos se forman en vivo (Realtime).
- Por decidir: la pantalla `/sala` para el proyector.
- **Supabase a la vista:**
  - Auth anónima.
  - Postgres con RLS: contactos y equipos.
  - Realtime: matches, equipos y `/sala`.
  - Edge Function: el agente que arma la ficha y evalúa.
  - Storage: solo si se suben CVs en PDF.
- Datos de la sala en pantalla: solo el primer nombre y el rol.

## Fuera del MVP (va al pitch como visión)
Radar diario automático (pg_cron), panel para VCs y aceleradoras, pagos, eventos propios con sponsors, comunidad con posteos, reputación después de una hackathon ("¿volverías a trabajar con esta persona?"), agente que ayuda a postular a convocatorias y expansión a LatAm.

## Orden de recorte si algo se atrasa
1. Proponer reunión.
2. Lectura de mercado (queda solo la evaluación de la idea).
3. Convocatorias que calzan con el equipo.
4. Filtros del feed.

**No se recorta:** el onboarding con la ficha, el swipe, el match que libera el contacto y el feed.

## Negocio (al final del pitch, como respaldo)
Gratis para founders, con un Pro barato (US$2,99 al mes). Lo pagan quienes quieren llegar a los founders: sponsors de eventos y hackatones, aceleradoras, VCs y programas como Corfo o Start-Up Chile. La adquisición viene de hackatones, universidades y comunidades.

## Marca
- **Referencia:** `shots/ref-omis.png` (Omis). Azul eléctrico protagonista (~#2F6BFF), blanco, negro y escala de grises fríos; textura de grilla de puntos; tarjetas redondeadas y logo geométrico de trazo grueso redondeado. Limpio, formal y amigable.
- **Mascota:** `shots/ref-mascota.png` es la mascota de Frank y solo sirve para el TONO (3D de plastilina, amigable, con poses). La nuestra tiene que ser **totalmente distinta**: azul, otra silueta, sin visor ni onda. Concepto: **"Yunti"**, un frijol redondo azul con ojos grandes y un nudo de dos anillos en la panza (el logo). Los equipos se dibujan como varios Yunti tomados de la mano (2 a 5).
- **Logo:** dos anillos redondeados entrelazados (yunta = dos que se unen), en blanco sobre azul.
- **Recursos permitidos:** fontshare, realtimecolors, iconoir, uiverse, lottiefiles, rive, shadergradient, unicorn.studio, land-book y darkmodedesign. Una sola dirección; nada de decidir colores en el evento.

## Cambio de rumbo (10-dic)
No hay pantalla `/sala` ni QR como centro. La portada se mueve sola (un bot hace swipes en la BD y Realtime los pinta) para que las capturas del agente de Supabase y cualquier visita lo entiendan sin hacer clic. El link de LinkedIn o del CV se guarda y se libera con el match (la IA no lo lee).
