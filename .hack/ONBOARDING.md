# Onboarding · Yunta (nombre de trabajo)

Estado: confirmado
Confirmado por Vicente en el chat de preparación, 10-dic-2026 ("hagámoslo de la forma en la que lo buscamos"). Supuestos marcados con (S): Vicente puede cambiarlos y se ajustan sin rehacer el plan.

1. **Reto:** no es una hackathon de negocio; hay que hacer algo COOL con Supabase. El MCP de Supabase es obligatorio y se usa 1 feature (la BD). Un agente de Supabase sigue el repo, lo despliega o lo abre y saca capturas. Vota el público (cada participante) más el staff (5 puntos). Nos enfocamos en el voto del público. Ver TRACK.md.
2. **Problema:** quien quiere emprender no encuentra con quién, alguien alineado con cómo piensa y trabaja. "La idea puede cambiar, el founder no."
3. **Valor:** la IA entiende quién eres y te muestra con quién podrías construir. Si ambos dicen que sí, se libera el contacto y se arma un equipo de 2 a 5. Un feed de convocatorias, fondos, eventos y hackatones te hace volver.
4. **Agente:** una Edge Function arma la ficha de founder a partir de las preguntas y la frase. Extra: evalúa la idea con una lectura de mercado, sin cifras. Lleva respaldo marcado si falla.
5. **Datos:** Postgres con RLS y triggers. El match, el equipo (máximo 5) y el desbloqueo del contacto viven en la base. Founders sembrados con un bot que hace swipes para que la portada se mueva sola. Feed real precargado.
6. **Producto:** la portada ES la demo: hero en vivo, ficha, swipe, equipo, feed y "esto lo decide la base de datos". Debajo, el onboarding real y el swipe para quien lo pruebe.
7. **Demo:** las capturas del agente y la gente que abre el link. Sin clics: todo se ve al hacer scroll.
8. **Diseño:** azul eléctrico, blanco, negro y grises fríos; textura de puntos; geometría redondeada (referencia Omis). Una mascota propia, amigable, azul y totalmente distinta a la de Frank. Ver BRIEF, línea Marca.
9. **Negocio:** solo una línea en el README como visión.
10. **Pitch:** el README cuenta la historia (mini historia, GIF o captura, link vivo, cómo se usó Supabase y el MCP).
11. **Calidad:** que un amigo vea las capturas y diga "oh, qué bacán". Deploy temprano y estable, con commits y push cada 10-15 minutos.
12. **Prioridades:** portada viva > match en la BD > ficha con IA > feed > extras (idea, reunión).

(S) Nombre: **Yunta** (en Chile, tu yunta es tu partner de confianza). Se cambia con `gh repo rename` si Vicente elige otro.
