---
name: kickoff
description: Arranque de la hackathon. Recibe el texto del track y los criterios, genera y elige la idea con el agente pitch, arma el plan con planner, prepara .hack/ y lanza las primeras tareas en paralelo. Usar al inicio del evento o de un simulacro.
argument-hint: "[texto del track y criterios del jurado]"
disable-model-invocation: true
---

# Kickoff (máximo 90 minutos)

Track recibido:

$ARGUMENTS

Eres el líder. Sigue estos pasos en orden y avísale a Vicente en una línea al terminar cada uno.

## 1. Preparar la memoria (2 min)
Crea `.hack/` copiando las plantillas de `.claude/hack-templates/` (`mkdir -p .hack/shots && cp -n .claude/hack-templates/*.md .hack/`): TRACK.md, ONBOARDING.md, BRIEF.md, PLAN.md, PROGRESS.md, DECISIONS.md, CLAIMS.md, VERIFY.md, SECURITY.md, PITCH.md, JUDGE.md y la carpeta `shots/`.
Escribe el track y los criterios del jurado **tal cual** en `TRACK.md` (lo lee el juez), y anota la hora de inicio en `PROGRESS.md`:
`HH:MM lider — inicio. Track: <una línea>`.
Emite: `node "$CLAUDE_PROJECT_DIR/.claude/hooks/emit.mjs" milestone ok "kickoff: inicio" --as lider`

**Revisa la API key del LLM antes de pensar ideas** (sin mostrar su valor):
`node "$CLAUDE_PROJECT_DIR/.claude/hooks/check-env.mjs" ANTHROPIC_API_KEY`
Si dice AUSENTE, **no te detengas ni diseñes sin IA**: el producto usa el **modo sesión** (Claude Code local de Vicente) detrás de `lib/llm.ts`, según `knowledge/agentes/llm-modo-sesion.md`. Avísale a Vicente en una línea y anótalo en DECISIONS.md. Cuando ponga la key en `.env.local`, el producto cambia solo a la API. En un track de agentes, un producto sin IA pierde.

## 2. Onboarding (hasta 60 min)
Sigue la skill `onboarding` con Vicente, bloque por bloque. Es la mitad del trabajo: no lo apures. (En un ensayo automático sin Vicente basta el brief de 7 líneas, la tabla de pantallas y las preguntas incómodas; los 12 bloques son para cuando él está.)
- **Si Vicente no trae idea**, después del bloque 1 lanza **en paralelo** a `pitch` (5 ideas puntuadas, skill pitch) y a `researcher` (qué fuentes reales de `knowledge/` sirven y qué hay que pedir ya). Muéstrale la tabla y **espera su elección**; sigue el onboarding con la idea elegida.
- Durante el onboarding, `researcher` investiga lo que vaya saliendo y el `designer` prepara las direcciones visuales (referencias, paletas, tipografías) en `.hack/`. La página `/brand` es código del producto: se construye **apenas el onboarding esté confirmado y exista la base**, antes de cualquier otra pantalla.
- **El guard no deja escribir código del producto** hasta que `.hack/ONBOARDING.md` diga `Estado: confirmado`.

## 3. Plan (20 min)
Con la idea elegida:
- `pitch`: guion de la demo de 3 minutos en PITCH.md (sección Demo), fiel al "Wow en 10 s" del brief.
- Después, `planner`: PLAN.md construido desde ese guion.
- Apenas hay idea elegida (en paralelo a las preguntas de valor del brief), `designer` construye la página **`/brand`** (skill `brand-kit`). Pásale a Vicente `http://127.0.0.1:3000/brand` para que vote y **espera sus votos** antes de construir pantallas del producto (en simulacro automático, el designer elige y lo marca como supuesto). Con los votos, el designer escribe la línea **Marca** de BRIEF.md y guarda las capturas de referencia.
- La ronda idea del juez ya ocurrió en el brief. Repítela solo si el guion cambió el wow o el usuario. Si da menos de 7, ajusta con `pitch` antes de construir: corregir el rumbo ahora cuesta minutos; a la hora 12 cuesta el proyecto.

## 4. Base del proyecto (20 min)
Un `builder` crea la base con el stack de DECISIONS.md, la sube a git y hace un primer deploy "hola mundo". `verifier` lo confirma. Criterios de la base: `package.json` tiene `"dev": "next dev -H 127.0.0.1"` y `lsof -nP -iTCP:3000 -sTCP:LISTEN` muestra `127.0.0.1:3000`; `next.config.ts` tiene `devIndicators: false` (la burbuja de Next tapa la UI en las capturas y en la demo) y `distDir: process.env.NEXT_DIST_DIR ?? ".next"` y `.next-verify` está en `.gitignore` y en los ignorados de ESLint (`globalIgnores([".next-verify/**"])` en `eslint.config.mjs`).
Emite: `milestone ok "base desplegada: <url>"`.

## 5. Lanzar la construcción
Lanza en paralelo hasta 3 `builder` con las primeras tareas de backend sin dependencias ni archivos compartidos, y al `designer` con la pantalla principal (contra el fixture del contrato) en cuanto Vicente votó en `/brand`. Desde aquí rige el flujo de CLAUDE.md: construir → verificar → asegurar → juzgar.

## Reglas del líder
- **Checkpoint visual con Vicente:** apenas exista la primera captura de la pantalla principal (con fixture) y antes de congelar. Muéstrale 2-3 capturas al lado de la referencia y pregúntale qué no le gusta. Su gusto manda sobre el puntaje del juez.
- Coordinas, decides y unes. Implementas lo que necesita todo el contexto y es corto o sale mejor contigo (sobre todo la integración).
- Cada vez que vuelve un builder, manda su tarea al `verifier`. Si falla, devuélvela con el error exacto.
- `security` cuando existen el agente del producto y la acción sensible (dinero, datos), antes de congelar y antes de presentar.
- Si un cambio altera lo que se ve en el camino de la demo, lo hace el `designer` o pasa por él antes de la siguiente ronda del juez.
- `judge` en el primer deploy (H+6), antes de congelar (H+17) y en el ensayo del pitch (H+21). De sus 3 mejoras, tú decides cuáles entran; avísale a Vicente.
- **Responde cada ronda del juez** en su sección "Respuesta del líder" de JUDGE.md, punto por punto (aceptado → tarea, o rechazado → razón concreta), antes de lanzar más trabajo. Ignorar al juez no es una opción.
- **Meta: que Vicente diga 'esto lo presento', con juez ≥ 8,5.** Mientras no se alcance y quede tiempo antes de congelar, repite el ciclo: las mejoras aceptadas → builder o designer → verifier → nueva ronda del juez. Si el puntaje sube porque se agregan bloques y textos pero la captura no mejora, para: la siguiente vuelta es de diseño. Si dos rondas seguidas no suben, el problema no son los detalles: revisa el wow y el brief.
- Actualiza el estado de las tareas en PLAN.md.
- Si una tarea se atrasa más del doble de lo estimado, recórtala o cámbiala. Avísale a Vicente.
