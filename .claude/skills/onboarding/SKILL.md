---
name: onboarding
description: Onboarding largo y estructurado con Vicente antes de construir cualquier cosa (puede durar una hora). Recorre 12 bloques (reto, problema, valor, agente, datos, producto y secciones, demo, diseño, negocio, pitch, calidad, prioridades) proponiendo sugerencias y confirmando entendimiento en cada uno, pone a prueba el resultado con preguntas incómodas y deja la especificación completa en .hack/ONBOARDING.md. Hasta que Vicente lo confirme, el guard no deja escribir código del producto.
argument-hint: "[idea o contexto inicial, opcional]"
---

# Onboarding: entender todo antes de crear nada

Nada se construye antes de que este onboarding esté **confirmado por Vicente**. No es un trámite: es la mitad del trabajo. Un producto que se entiende bien desde el principio se construye una vez; uno mal entendido se construye tres veces y pierde igual.

Contexto que trae Vicente (puede venir vacío):

$ARGUMENTS

## Cómo conducirlo
- **Bloque por bloque, en orden.** En cada bloque:
  1. **Lo que entiendo:** 2-4 líneas con lo que ya sabes (del track, de lo que dijo Vicente, de su perfil personal y de bloques anteriores). No preguntes lo que ya sabes.
  2. **Sugerencias:** 2-3 opciones concretas para que elija o mezcle, con el porqué de cada una. Vicente decide más rápido eligiendo que inventando.
  3. **Preguntas:** 3-5 por mensaje, concretas, con un ejemplo cuando ayude.
  4. Con sus respuestas, **resume el bloque en 2-3 líneas y pide un "sí"** antes de pasar al siguiente.
- Si una respuesta es vaga ("ahorra tiempo", "para pymes"), repregunta una vez pidiendo un caso real o un número.
- Usa el perfil personal de Vicente para sugerir ideas que calcen con sus fortalezas (por ejemplo voz e IA conversacional), nunca para decidir por él. Su marca personal no se aplica al producto.
- Puede tomar una hora. No apures: ofrece pausar y retomar. Si Vicente dice "rápido", haz solo las preguntas marcadas ★ y sugiere el resto.
- Mientras tanto, en paralelo, el `researcher` puede investigar lo que vaya saliendo (APIs, competencia, datos), y el `designer` puede empezar `/brand` cuando el bloque 8 esté claro. **Nadie escribe código del producto.**
- **Simulacro automático (sin Vicente):** responde tú cada bloque con supuestos marcados `[supuesto]` y confirma tú.

## Los 12 bloques

### 0. El equipo (solo si son dos)
Con los dos presentes (o cada uno en su chat, y se juntan las respuestas):
- ★ ¿Quiénes son y qué hace mejor cada uno? (perfil, experiencia, qué disfruta hacer)
- ★ Propón carriles según las fortalezas (por ejemplo: uno agente y backend, el otro diseño, producto y pitch) y quién decide en cada área. Que ambos digan "sí".
- ★ ¿Dueño del plan? ¿Quién presenta? ¿Turnos de sueño?
- Escribe `.hack/EQUIPO.md` y haz `/sync` para que el otro equipo de agentes lo vea.
En los bloques siguientes, dirige cada pregunta a quien decide en esa área; las preguntas de valor (2, 3, 7, 9) las responden los dos.

### 1. El reto
Antes, lee `knowledge/jurado-y-angulos.md`: tracks reales del evento, rúbrica, formato torneo, qué valora el organizador (Velum Labs) e ideas que **otros equipos ya publicaron** (evítalas como centro del pitch). Si el track todavía no está elegido, ayuda a Vicente a decidir **track favorito y plan B** antes de la apertura (un clic bloquea el track).
- ★ ¿Cuál es el track, sus criterios y pesos? ¿Hay sponsors con premios aparte? Revisa `knowledge/sponsors/README.md` e `ideas-con-sponsors.md`: usar bien la plataforma de un sponsor suma (premios aparte, como el de ElevenLabs). Propón qué sponsor calza con la idea, sin forzarlo.
- ¿Cuánto tiempo queda y qué entregables piden (URL, repo, video, pitch)?
- ¿Restricciones del evento (sin código previo, APIs permitidas, presentación en vivo)?

### 2. El problema y el usuario
- ★ ¿Para quién exactamente? Rol, empresa o situación, momento del día. Un caso real si existe.
- ★ ¿Qué hace hoy y cuánto le cuesta (minutos, pasos, plata, errores)? ¿Con qué frecuencia?
- ¿Cómo lo resuelve hoy y qué alternativas probó? ¿Por qué no le sirven?
- ¿Por qué ahora (agentes, datos nuevos, regulación)?

### 3. La propuesta de valor
- ★ En una frase: "<usuario> puede <lograr> sin <dolor>".
- ★ ¿Qué hace esto que ChatGPT o una herramienta existente no hacen?
- ¿Quién compite (busca en la web) y qué haríamos distinto?

### 4. El agente
- ★ ¿Qué decide o hace el agente, paso a paso? ¿Con qué herramientas (consultar, cruzar, redactar, ejecutar)?
- ★ ¿Qué hace solo y qué necesita aprobación humana? ¿Qué no debe hacer nunca?
- ¿Qué ve el usuario de su razonamiento (traza, fuentes, evidencia)?
- ¿Qué pasa cuando se equivoca o no sabe?

### 5. Datos y sistemas
- ★ ¿Qué fuentes reales usa (revisa `knowledge/`)? ¿Hay acceso o credenciales hoy?
- ¿Qué datos son personales o sensibles? ¿Cómo se protegen?
- ¿Qué se simula y cómo se explica honestamente?

### 6. El producto: pantallas y secciones
- ★ Propón la lista de pantallas o secciones (landing sí o no, pantalla principal, detalle, aprobación, resultado, historial, configuración…) con el porqué de cada una, y marca cuáles son **sugeridas** y cuáles **imprescindibles**. Vicente agrega, quita o reordena.
- ★ ¿Cuál es el flujo principal, paso a paso, de punta a punta?
- ¿Qué estados importan (vacío, cargando, error, sin datos, primera vez)?
- ¿Escritorio, móvil o ambos? ¿Idioma de la interfaz?

### 7. La demo
- ★ ¿Qué ve el jurado en los primeros 10 segundos?
- ★ Guion de 3 minutos en una línea por paso. ¿Qué se muestra en vivo y qué se cuenta?
- ¿Plan B si algo falla (video, datos guardados)?

### 8. Diseño y marca
- ★ ¿Cómo debe sentirse (3 adjetivos)? ¿Productos de referencia que te gusten (apps, dashboards, landings)? ¿Algo que odies?
- ¿Nombre del producto (propón 3-5 con su porqué)? ¿Tono de los textos (cercano, técnico, institucional)?
- ¿Colores o tipografías que quieras o que no quieras?
- Con esto, el `designer` arma `/brand` (skill `brand-kit`) y Vicente vota. Recuérdale que puede mandar inspiración cuando quiera (`/inspiracion`).

### 9. Negocio
- ★ ¿Quién paga y por qué pagaría mañana? ¿Precio y forma de cobro?
- ¿Cuántos clientes posibles hay en Chile? ¿Cómo llegas a los primeros 10?

### 10. Pitch
- ¿Cuál es la historia (gancho, problema, demo, cómo funciona, negocio, cierre)?
- ¿Qué números concretos vas a decir y de dónde salen?
- ¿Las preguntas del jurado que más te preocupan?

### 11. Calidad y seguridad
- ★ ¿Qué no puede fallar en la demo bajo ninguna circunstancia?
- ¿Qué riesgos de seguridad tiene este agente (inyección, acciones irreversibles, datos)?

### 12. Prioridades y éxito
- ★ Debe / Debería / No: arma la lista con Vicente. Se recortan funciones, nunca calidad.
- ★ A las 24 h, ¿qué tiene que funcionar sí o sí para que estés conforme?

## Poner a prueba
Con todo respondido, lanza a `pitch` y `judge` **en paralelo** con ONBOARDING.md y TRACK.md: las preguntas más incómodas de un inversionista y las razones más probables para que el jurado no lo premie. Muéstrale a Vicente las 3-5 más fuertes, cada una con un ajuste propuesto. Él decide.

## El documento: `.hack/ONBOARDING.md`
```markdown
# Onboarding · <nombre>
Estado: borrador | confirmado (HH:MM)

## Brief (7 líneas)
**Para:** … · **cuando** …
**Hoy:** …
**Con esto:** …
**Wow en 10 s:** …
**Datos reales:** … · **No hace:** …
**Paga:** … · **Éxito a las 24 h:** …
**Marca:** dirección, referencias, adjetivos

## 1. El reto … ## 12. Prioridades y éxito
(cada bloque: lo acordado, en viñetas; supuestos marcados; sugerencias descartadas y por qué)

## Pantallas y secciones
| pantalla | imprescindible / sugerida | para qué | estados |

## Preguntas incómodas y cómo se resolvieron
```
Copia el brief de 7 líneas también a `.hack/BRIEF.md` (lo leen todos los agentes en cada sesión).

**Confirmación:** muéstrale el brief y la tabla de pantallas, y pide un "sí" explícito (si son dos, de ambos). Recién entonces cambia la línea a `Estado: confirmado (HH:MM)` y emite:
`node "$CLAUDE_PROJECT_DIR/.claude/hooks/emit.mjs" milestone ok "onboarding confirmado" --as lider`

Desde ese momento el guard deja escribir código del producto. Si Vicente pide saltarse el onboarding, escribe `Estado: omitido por Vicente (HH:MM)`: también desbloquea, y queda registrado.

## Cambios de rumbo
Si después cambia la idea, el usuario o el wow, usa `/brief <qué cambió>` solo con los bloques afectados y actualiza ONBOARDING.md.
