# Contexto del proyecto (léelo primero)

## Situación
- Vicente llega al Supabase Builder Day con una idea a medio desarrollar, que trabajó con otro agente en Claude (la plataforma). **La pega como brief en este chat.**
- Esta es la fase de **preparación** (ver "MODO BUILDER DAY" en CLAUDE.md): aterrizar la idea a un MVP de 90 minutos, el esquema de Supabase, el plan por minuto y el pitch. Nada de código del producto antes del minuto 0.

## Lo que Vicente ya decidió
- **Pitch como mini historia:** una persona concreta (por ejemplo, alguien que se queda solo con su problema) → lo que hicimos → la sala lo prueba en vivo → por qué puede crecer.
- **Modelo:** no necesita ser un negocio gigante. Tiene que poder crecer como **plataforma o comunidad** con valor real; la plata puede venir de sponsors, instituciones u otras fuentes. Que se note que es un sistema serio y no una app de una pantalla.

## Lo que el agente debe hacer con el brief
1. Leer el brief completo y resumirlo en 5 líneas para que Vicente confirme que se entendió.
2. Onboarding corto: solo lo que falte, con preguntas cerradas y una recomendación en cada una.
3. Recortar a un MVP que quepa en 90 minutos, con **un momento de demo donde la sala participa desde el celular** y Supabase a la vista.
4. Proponer 3 nombres cortos y memorables (los nombres genéricos pierden votos).
5. Escribir ONBOARDING (confirmado), BRIEF, PLAN por minuto, DECISIONS (esquema y RLS como texto) y PITCH (guion de 60 segundos con la mini historia y la respuesta a las 3 preguntas probables del jurado).
6. Hacer el ensayo en seco: recorrer el plan minuto a minuto, buscar qué podría fallar en la sala y dejar su respaldo.

## Ideas en la mesa
<!-- agrega sin borrar -->
- (líder, prep) Brief original en `.hack/ref/brief-original.md`: plataforma de matchmaking de founders (entrevista IA, evaluador de duplas, dinámica de conexión, feed de convocatorias). Juez ronda 0: 3.6/10 tal cual.
- (juez ronda 0) Giro propuesto: **la sala es el pool**. QR + Auth anónima + 3 toques → dupla real a metros; pantalla `/sala` en Realtime para el proyector con las líneas de cada dupla; desbloqueo de contactos solo en persona (código de 4 dígitos + trigger/RLS); veredicto "dónde van a pelear" + nombre de la dupla. La plataforma completa queda como visión en el pitch.
- (Vicente, prep) No quiere perder la plataforma: feed de noticias/convocatorias/fondos/hackatones sigue en el producto. Quiere: IA que evalúe la idea (análisis de mercado rápido) y que eso defina qué perfil buscar; onboarding rápido pegando LinkedIn o CV; onboarding individual (no dinámica 1 a 1); match mutuo que se concreta agendando una reunión.
- (líder, prep) Propuesta de síntesis: un solo análisis de IA (perfil + idea opcional + perfil que te falta + 3 convocatorias del feed que calzan) → matches de la sala y del seed → ambos confirman y eligen horario → contactos desbloqueados. Feed precargado con ítems reales (sin pg_cron). `/sala` en el proyector.
- (Vicente, 10-dic) CAMBIO DE REGLAS: no es hackathon de negocio sino "hacer algo cool" con Supabase (MCP obligatorio + 1 feature: la BD). Lo juzga un agente de Supabase que levanta la app, hace scroll y saca un GIF. Commits y push constantes. Ver TRACK.md.
- (líder) Implicancia: la página principal ES la demo. Tiene que moverse sola al cargar (sin login ni clics): founders apareciendo, swipes, matches que disparan el trigger, contacto que se libera, equipos que se forman hasta 5, todo en vivo desde Postgres + Realtime. El onboarding y el swipe real siguen, pero el GIF se gana con el autoplay.
