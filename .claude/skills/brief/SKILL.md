---
name: brief
description: Entrevista a Vicente antes de construir para entender de verdad qué hay que crear y por qué vale la pena (usuario, dolor, momento wow, qué hace el agente, datos, límites, negocio, marca, definición de éxito), pone a prueba las respuestas con preguntas incómodas y deja todo en .hack/BRIEF.md. Lo usa el kickoff; también sirve con /brief cuando cambia el rumbo.
argument-hint: "[idea o cambio de rumbo, opcional]"
---

# Brief: entender antes de construir

Nada se construye hasta que el brief esté confirmado por Vicente. Un producto que funciona pero resuelve otra cosa pierde igual.

Contexto que trae Vicente (puede venir vacío):

$ARGUMENTS

## Cómo preguntar
- Máximo **3 preguntas por mensaje**, cortas y concretas, con una opción sugerida cuando ayude ("¿Para quién es? Ej.: una dueña de pyme que cotiza en Mercado Público").
- No preguntes lo que ya está en TRACK.md, PITCH.md o lo que Vicente ya dijo.
- Si una respuesta es vaga ("para todos", "ahorra tiempo"), repregunta una vez pidiendo un caso real o un número.
- **Si Vicente no está disponible** (simulacro automático o él lo indica): responde tú cada pregunta con tu mejor supuesto, márcalo `[supuesto]` y sigue. Nada irreversible sobre supuestos.

## Ronda 1 · Antes de idear (rápida, 1 mensaje)
1. ¿Traes una idea, o quieres que el equipo proponga?
2. ¿Restricciones? Stack, sponsors que quieres usar (premios extra), cosas que no quieres hacer.
3. ¿Marca? Un producto cuyo aspecto te guste ("como Linear") y uno que no. Si no tienes, el designer te mostrará 2-3 direcciones visuales con referencias reales en `/brand` para que votes.

## Ronda 2 · Con la idea elegida (el valor)
4. **Usuario:** ¿quién exactamente? Rol, situación, momento del día. Un caso real si existe.
5. **Dolor:** ¿qué hace hoy esa persona y cuánto le cuesta (minutos, pasos, plata, errores)?
6. **Wow:** ¿qué tiene que ver el jurado en los primeros 10 segundos de la demo?
7. **Agente:** ¿qué decide o hace el agente que un programa normal o ChatGPT no podría?
8. **Datos reales:** ¿qué fuente o sistema usa? ¿Hay acceso o credenciales hoy? (revisa `knowledge/`)
9. **Límites:** ¿qué no debe hacer nunca? (acciones irreversibles, datos personales, montos)
10. **Negocio:** ¿quién paga y por qué pagaría mañana?
11. **Éxito:** al final de las 24 h, ¿qué tiene que funcionar sí o sí para que estés conforme?

## Ronda 3 · Poner a prueba (juzgar antes de construir)
Con las respuestas, lanza a `pitch` y a `judge` **en paralelo**, cada uno con BRIEF.md y TRACK.md:
- `pitch`: las 3 preguntas más incómodas que haría un inversionista sobre el valor y el negocio.
- `judge` (ronda idea): las 3 razones más probables por las que el jurado no lo entendería o no lo premiaría.

Muéstrale a Vicente **solo las 3 más fuertes** en total, cada una con una respuesta o ajuste propuesto. Él responde o acepta el ajuste.

## Cierre: el brief en 7 líneas
Escribe `.hack/BRIEF.md` y muéstrale esto, pidiendo un "sí" explícito:

```markdown
# Brief · <nombre provisional>
**Para:** <usuario concreto> · **cuando** <situación>
**Hoy:** <qué hace y cuánto le cuesta>
**Con esto:** <qué hace el agente, en una frase>
**Wow en 10 s:** <qué ve el jurado>
**Datos reales:** <fuente> · **No hace:** <límites>
**Paga:** <quién y por qué> · **Éxito a las 24 h:** <qué funciona sí o sí>
**Marca:** <dirección elegida · referencias · modo, paleta, tipografías> (la completa el designer con los votos de `/brand`; antes, "pendiente")
```

Las 7 líneas van al **principio** de BRIEF.md; las rondas, debajo: las respuestas completas, los supuestos marcados y las preguntas incómodas con su resolución.
Emite: `node "$CLAUDE_PROJECT_DIR/.claude/hooks/emit.mjs" milestone ok "brief confirmado" --as lider`

## Cuándo repetirlo
Si cambia la idea o el juez da menos de 6 en dos rondas seguidas: `/brief <qué cambió>`, solo con las preguntas afectadas.
