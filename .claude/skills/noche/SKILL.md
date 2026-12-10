---
name: noche
description: Prepara el modo noche antes de que Vicente duerma (3-4 h): arma una cola de trabajo reversible y priorizada en .hack/NOCHE.md, deja todo commiteado con tag, y le indica cómo lanzar el vigilante (scripts/modo-noche.sh) que trabaja por ciclos, se recupera solo si fallan los agentes o la API key y deja un informe en .hack/MANANA.md.
argument-hint: "[horas de sueño, por defecto 4]"
disable-model-invocation: true
---

# Modo noche

**Si son dos personas:** primero turnos. Mientras uno duerme, el otro lidera y su equipo de agentes avanza ambos carriles. El modo noche es para cuando duermen los dos: antes de lanzarlo, `/sync` en ambas máquinas y el vigilante corre en **una sola** (la que quede enchufada).

Vicente se va a dormir unas $ARGUMENTS horas (si viene vacío, 4). El equipo sigue trabajando solo, pero **solo en lo reversible**: nada que él tenga que deshacer al despertar.

## 1. Cerrar lo que está en curso (10 min)
- Espera a que terminen los subagentes en curso o anota en PROGRESS.md dónde quedaron.
- Commit de todo lo terminado (`git add <rutas> .hack/`; `git add -A` solo si ya no hay agentes trabajando) y `git tag noche-inicio`.
- Corre el `verifier` sobre el estado actual: si algo está roto, eso va primero en la cola.

## 2. Armar la cola en `.hack/NOCHE.md`
Pregúntale a Vicente (máximo 3 preguntas) qué quiere encontrar listo al despertar. Después escribe la cola, **de lo más importante a lo menos**, con tareas que cumplan las 3 condiciones: reversibles, verificables por el `verifier` y que no cambien el brief.

Buenas tareas de noche:
- Terminar funciones del plan que ya estaban decididas (con verifier después de cada una).
- Pasadas de diseño del `designer` sobre el camino de la demo, contra los votos de `/brand`; **opciones nuevas en `/brand`** para que Vicente vote al despertar (nunca aplicarlas sin su voto si cambian la dirección).
- Rondas del `judge` y del `security`, y arreglar lo que encuentren (si es un rediseño grande, déjalo propuesto, no hecho).
- Tests, estados vacíos y de error, textos de la interfaz, rendimiento.
- Borradores del pitch y de las preguntas del jurado, video de respaldo, fixtures de respaldo de las APIs.

**Prohibido de noche** (el guard lo bloquea con `HACK_KIT_NOCHE=1`): deploy a producción, `git push`, borrar historial o ramas, borrar `.hack/`, reescribir BRIEF.md u ONBOARDING.md, pivotear, gastar dinero o crear cuentas.

Formato:
```markdown
# Noche · inicio HH:MM · despertar ~HH:MM
## Cola
- [ ] N1 · <tarea> · agente · criterio de "listo"
- [ ] N2 · …
## Si sobra tiempo
- [ ] …
## No tocar
- <lo que Vicente pidió no tocar>
```

## 3. Lanzar el vigilante
Dile a Vicente que, desde una terminal **en la carpeta del proyecto**, corra:
```bash
<ruta-al-kit>/scripts/modo-noche.sh . <horas>
```
y que deje el notebook **enchufado y con la tapa abierta** (el script evita que se suspenda). Puede cerrar Conductor: el vigilante trabaja solo.

## 4. Cómo trabaja cada ciclo (lo hace el vigilante, no tú)
Cada ciclo es una sesión nueva de Claude Code que lee la memoria, toma la siguiente tarea sin marcar de NOCHE.md, la hace con el equipo (builder/designer → verifier), la marca `[x]` con la hora, hace commit y `git tag noche-HHMM`, y escribe una línea en PROGRESS.md. Si una tarea falla dos veces, la marca `[!]` con el motivo y pasa a la siguiente.

## 5. Al despertar: `.hack/MANANA.md`
El último ciclo (o el vigilante si se acaba el tiempo) deja el informe:
- qué se hizo (con el tag de cada paso) y qué quedó pendiente o falló;
- capturas nuevas en `.hack/shots/` y opciones nuevas en `/brand` para votar;
- puntaje del juez antes y después;
- decisiones que esperan a Vicente;
- si hubo cortes (API key, límite, caídas) y cómo se recuperó.

Si algo de la noche no le gusta: `git checkout -b manana noche-inicio` y se sigue desde antes de dormir.
