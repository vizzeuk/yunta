# Pitch · Yunta (top 3: 3 min + 2 min de preguntas)

## Guion (3 min)
1. **Persona (20 s).** "Camila es técnica, tiene una idea y una hackathon en dos semanas. Conoce a mucha gente, pero a nadie que trabaje como ella. Termina partiendo sola. Y el 65 % de las startups de alto potencial que mueren, mueren por problemas entre founders (Wasserman, Harvard)."
2. **Qué hicimos (15 s).** "Yunta: encuentra a tu yunta para construir. La idea puede cambiar; tu yunta, no."
3. **Demo (1 min 45 s), en el celular y en la pantalla:**
   - Abro la portada: "esto que se mueve no es una animación: son founders haciendo match en Postgres, ahora mismo".
   - "Crea tu ficha": 7 toques + una frase → ficha armada por IA.
   - Swipe → match en segundos → **el contacto se libera** → "esto no lo decide la pantalla: lo decide RLS".
   - Equipo de hasta 5 + convocatorias que les calzan.
   - Bloque "esto lo decide la base de datos": trigger + política + contadores en vivo.
4. **Por qué puede crecer (40 s).** "Hoy es esta sala; mañana, cada hackathon y comunidad de Chile. Gratis para founders; lo pagan quienes quieren llegar a ellos: sponsors de eventos, aceleradoras, Corfo y Start-Up Chile."

## Preguntas probables
- **¿En qué se diferencia de YC Co-Founder Matching o KeFounder?** Ellos terminan en el match. Aquí el match arma un equipo de 2 a 5 y el feed te trae las convocatorias que les calzan. Y la regla del contacto vive en la base de datos, no en la interfaz.
- **¿Qué hace Supabase?** Todo: RLS para el contacto, triggers para el match y el equipo, pg_cron para el bot, Realtime para la portada, Auth anónima y una Edge Function para la ficha. Construido con el MCP de Supabase.
- **¿Qué pasa con mis datos?** El contacto solo lo ve quien hizo match contigo o está en tu equipo, y se comprueba en Postgres. En pantalla se muestran solo el primer nombre y el rol.
- **¿Los founders son reales?** Los de ejemplo son bots marcados como "simulado"; las personas que entran desde la sala son reales y hacen match con ellos o entre sí.
